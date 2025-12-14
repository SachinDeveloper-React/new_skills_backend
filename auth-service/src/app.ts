import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes";
import { errorHandler } from "./middlewares/error.middleware";
import { initKafka, initKafkaConsumer } from "./kafka";


require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 60 * 1000, max: 100 }));

app.use("/api/auth", authRoutes);

app.get("/health", (_, res) => res.json({ status: "Auth Ok" }));

app.use(errorHandler);

const start = async () => {
    await initKafka();

    // small delay to ensure broker stability
    await new Promise((r) => setTimeout(r, 5000));

    await initKafkaConsumer();
};

start();

export default app;
