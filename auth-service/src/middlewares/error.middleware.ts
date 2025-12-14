import { NextFunction, Request, Response } from "express";
import { Error } from "mongoose";

// src/middlewares/error.middleware.ts
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);
  res.status(500).json({ message: "Internal Server Error" });
};
