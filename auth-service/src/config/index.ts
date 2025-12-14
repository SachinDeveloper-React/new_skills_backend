require("dotenv").config();
export const config = {
  PORT: process.env.PORT ? Number(process.env.PORT) : 3001,
  DB_URL: process.env.DB_URL || "mongodb://mongo:27017/auth_db",
  JWT_SECRET: process.env.JWT_SECRET || "replace_this_secret",
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "15m",
  REFRESH_TOKEN_EXPIRES: Number(
    process.env.REFRESH_TOKEN_EXPIRES || 60 * 60 * 24 * 30
  ), // seconds
  REDIS_USERNAME: process.env.REDIS_USERNAME || "default",
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || "password",
  REDIS_URL: process.env.REDIS_URL || "redis://redis:6379",
  REDIS_PORT: process.env.REDIS_PORT || 10911,
  KAFKA_BROKERS: [process.env.KAFKA_BROKERS_1 || "localhost:9094"],
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID || "auth-service",
  COOKIE_SECURE: process.env.COOKIE_SECURE === "true",
};
