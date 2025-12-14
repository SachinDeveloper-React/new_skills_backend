import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../utils/jwt";
import jwt from "jsonwebtoken";
import { config } from "../config";

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({ error: "Authorization required" });

  const parts = (authHeader as string).split(" ");
  if (parts.length !== 2)
    return res.status(401).json({ error: "Invalid authorization header" });

  const token = parts[1];
  try {
    const decoded = verifyAccessToken(token);
    // attach user info
    (req as any).userId = decoded.sub;
    (req as any).role = decoded.role;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export const validateJwt = (token: string) => {
  try {
    const decoded = verifyAccessToken(token);

    return {
      valid: true,
      user: decoded
    };
  } catch (err) {
    return {
      valid: false,
      user: null
    };
  }
};
