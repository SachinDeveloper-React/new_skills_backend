import { kafka } from "../index";
import { logger } from "../../utils/logger";
import { handleAuthValidateResponse } from "./handlers";

const kafkaConsumer = kafka.consumer({
    groupId: "categories-service-auth-group",
    sessionTimeout: 30000,
    heartbeatInterval: 3000,
    retry: {
        retries: 10,
    },
});

export const initKafkaConsumer = async () => {
    while (true) {
        try {
            logger.info("Categories:: Connecting Kafka Consumer...");

            await kafkaConsumer.connect();
            await kafkaConsumer.subscribe({
                topic: "auth.validate.response",
            });

            await kafkaConsumer.run({
                eachMessage: async ({ topic, partition, message }) => {
                    if (!message.value) return;

                    try {
                        const payload = JSON.parse(message.value.toString());
                        console.log("payload", topic, payload)
                        logger.info(`Categories:: Kafka message [${topic}]`, payload);
                        if (topic === "auth.validate.response") {
                            handleAuthValidateResponse(payload);
                        }
                    } catch (error) {
                        logger.error("Categories:: Failed to process Kafka message", error);
                    }
                },
            });

            logger.info("Categories:: Kafka Consumer connected");
            break;
        } catch (err) {
            logger.error("Categories:: Kafka Consumer failed, retrying in 3s...", err);
            await new Promise((res) => setTimeout(res, 3000));
        }
    }
};



