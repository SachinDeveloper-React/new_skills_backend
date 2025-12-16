import bcrypt from "bcrypt";
import Redis from "ioredis";
import { config } from "../config";
import { UserRepository } from "../repositories/user.repository";
import { signAccessToken } from "../utils/jwt";
// import { publishEvent } from "../utils/kafka";
import { logger } from "../utils/logger";
import { Role } from "../dtos/auth.dto";
import { publishEvent } from "../kafka";

const userRepo = new UserRepository();
const redis = new Redis({
  username: config.REDIS_USERNAME,
  password: config.REDIS_PASSWORD,
  host: config.REDIS_URL,
  port: Number(config.REDIS_PORT),
});

export class AuthService {
  async register(payload: {
    name: string;
    email: string;
    password: string;
    role?: Role;
  }) {
    const existing = await userRepo.findByEmail(payload.email);
    if (existing) throw new Error("Email already in use");

    const hashed = await bcrypt.hash(payload.password, 10);
    const user = await userRepo.create({ ...payload, password: hashed });

    // publish user.created event to kafka
    try {
      await publishEvent("user.created", {
        userId: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdBy,
      });
    } catch (err) {
      logger.error("Failed to publish user.created", { err });
    }

    return user;
  }

  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) throw new Error("Invalid credentials");

    // const ok = await bcrypt.compare(password, user.password);
    // if (!ok) throw new Error("Invalid credentials");

    const accessToken = signAccessToken({
      sub: user._id.toString(),
      role: user.role,
      email: user.email,
    });

    // generate a refresh token id (just a random jwt with long expiry or UUID), we'll store in redis
    const refreshTokenId = `rt:${user._id.toString()}:${Date.now()}`;

    await redis.setex(
      refreshTokenId,
      config.REFRESH_TOKEN_EXPIRES,
      user._id.toString()
    );

    return {
      accessToken,
      refreshToken: refreshTokenId,
      userId: user._id.toString(),
    };
  }

  async refreshToken(refreshTokenId: string) {
    const userId = await redis.get(refreshTokenId);
    if (!userId) throw new Error("Invalid refresh token");

    const user = await userRepo.findById(userId);
    if (!user) throw new Error("Invalid refresh token");

    const accessToken = signAccessToken({
      sub: user._id.toString(),
      role: user.role,
      email: user.email,
    });

    // Optionally rotate refresh token: delete old and create new
    await redis.del(refreshTokenId);
    const newRefreshId = `rt:${user._id.toString()}:${Date.now()}`;
    await redis.setex(
      newRefreshId,
      config.REFRESH_TOKEN_EXPIRES,
      user._id.toString()
    );

    return { accessToken, refreshToken: newRefreshId };
  }

  async logout(refreshTokenId: string) {
    await redis.del(refreshTokenId);
    return true;
  }

  async me(userId: string) {
    const user = await userRepo.findById(userId);
    if (!user) throw new Error("User not found");
    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
    };
  }
}
