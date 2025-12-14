import express from "express";
import categoryRoutes from "./routes/category.routes";
import { errorHandler } from "./middlewares/error.middleware";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { initKafka, initKafkaConsumer } from "./kafka";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimit({ windowMs: 60 * 1000, max: 100 }));

app.use("/api/categories", categoryRoutes);
app.get("/health", (_, res) => res.json({ status: "Categories Ok" }));
app.use(errorHandler);


const start = async () => {
    await initKafka();

    // small delay to ensure broker stability
    await new Promise((r) => setTimeout(r, 5000));

    await initKafkaConsumer();
};

start();



export default app;
