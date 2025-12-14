import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { config } from "../config";

export const signAccessToken = (payload: JwtPayload) => {
  const secret = config.JWT_SECRET as string;

  const options: SignOptions = {
    expiresIn: (config.JWT_EXPIRES_IN as any) || "24h",
  };

  return jwt.sign(payload, secret, options);
};

export const verifyAccessToken = (token: string): JwtPayload => {
  const secret = config.JWT_SECRET as string;
  return jwt.verify(token, secret) as JwtPayload;
};
