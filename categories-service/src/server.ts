import path from "path";
import dotenv from "dotenv";
dotenv.config({
  path: `${__dirname}/../.env`,
});

import mongoose from "mongoose";
import app from "./app";
import { config } from "./config";
import { logger } from "./utils/logger";

mongoose
  .connect(config.DB_URL)
  .then(() => {
    logger.info("MongoDB connected");
    app.listen(config.PORT, () =>
      logger.info(`Categories Service listening on port ${config.PORT}`)
    );
  })
  .catch((err) => {
    logger.error("Failed to start service", err);
    process.exit(1);
  });
