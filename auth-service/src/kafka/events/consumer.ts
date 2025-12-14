// import { kafka } from "..";
// import { validateJwt } from "../../middlewares/auth.middleware";
// import { publishEvent } from "./publisher";

// export const kafkaConsumer = kafka.consumer({
//     groupId: "auth-service-group",
// });

// export const initKafkaConsumer = async () => {
//     await kafkaConsumer.connect();
//     console.log("Auth:: Kafka consumer connected");

//     // Listen for validation requests
//     await kafkaConsumer.subscribe({ topic: "auth.validate.request" });

//     kafkaConsumer.run({
//         eachMessage: async ({ message }: any) => {
//             const data = JSON.parse(message.value.toString());
//             console.log("data data", data)
//             const { token, correlationId } = data;

//             console.log(`Auth:: Validation request received`, data);

//             // Validate JWT
//             const result = validateJwt(token);

//             // Build response message
//             const response = {
//                 correlationId,
//                 valid: result.valid,
//                 user: result.user || null,
//             };

//             // Publish response to categories-service (or any service)
//             await publishEvent("auth.validate.response", response);

//             console.log("Auth:: Validation response sent", response);
//         },
//     });
// };

import { kafka, publishEvent } from "../index";
import { logger } from "../../utils/logger";
import { validateJwt } from "../../middlewares/auth.middleware";

const kafkaConsumer = kafka.consumer({
    groupId: "auth-service-group",
    sessionTimeout: 30000,
    heartbeatInterval: 3000,
    retry: {
        retries: 10,
    },
});

export const initKafkaConsumer = async () => {
    while (true) {
        try {
            logger.info("Auth:: Connecting Kafka Consumer...");

            await kafkaConsumer.connect();
            await kafkaConsumer.subscribe({
                topic: "auth.validate.request",
            });

            await kafkaConsumer.run({
                eachMessage: async ({ topic, partition, message }) => {
                    if (!message.value) return;
                    try {
                        const payload = JSON.parse(message.value.toString());

                        const { token, correlationId } = payload;

                        if (!token || !correlationId) {
                            logger.warn("Auth:: Invalid payload received", payload);
                            return;
                        }

                        logger.info("Auth:: Validation request received", {
                            correlationId,
                        });

                        const result = validateJwt(token);
                        const response = {
                            correlationId,
                            valid: result.valid,
                            user: result.user || null,
                        };

                        // 🚀 Send response back
                        await publishEvent("auth.validate.response", response);

                        logger.info("Auth:: Validation response sent", {
                            correlationId,
                            valid: response.valid,
                        });
                        //    logger.info(`Auth:: Kafka message [${topic}]: ${payload}`);
                    } catch (error) {

                    }
                },
            });

            logger.info("Auth:: Kafka Consumer connected");
            break;
        } catch (err) {
            logger.error("Auth:: Kafka Consumer failed, retrying in 3s...", err);
            await new Promise((res) => setTimeout(res, 3000));
        }
    }
};
