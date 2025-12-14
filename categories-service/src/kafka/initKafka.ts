import { kafkaProducer } from "./index";
import { logger } from "../utils/logger";

export const initKafka = async () => {
    try {
        await kafkaProducer.connect();
        logger.info("Categories:: Kafka Producer connected");
    } catch (err) {
        logger.error("Categories:: Kafka Producer connection failed", err);
        process.exit(1);
    }
};
