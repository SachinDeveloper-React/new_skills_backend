// import mongoose from "mongoose";
// import app from "./app";
// import { config } from "./config";
// // import { initKafka } from "./utils/kafka";
// import { logger } from "./utils/logger";

// async function start() {
//   try {
//     // connect mongo
//     await mongoose.connect(config.DB_URL);
//     logger.info("MongoDB connected");

//     // init kafka producer
//     // await initKafka();

//     app.listen(config.PORT, () => {
//       logger.info(`Auth Service listening on port ${config.PORT}`);
//     });
//   } catch (err) {
//     logger.error("Failed to start service", err);
//     process.exit(1);
//   }
// }

// start();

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
      logger.info(`Auth Service listening on port ${config.PORT}`)
    );
  })
  .catch((err) => {
    logger.error("Failed to start service", err);
    process.exit(1);
  });
