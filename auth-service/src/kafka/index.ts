// import { Kafka } from "kafkajs";
// import { config } from "../config";
// import { logger } from "../utils/logger";

// console.log("config", config)
// export const kafka = new Kafka({
//     clientId: config.KAFKA_CLIENT_ID,
//     brokers: config.KAFKA_BROKERS,
// });

// export const kafkaProducer = kafka.producer();

// export const initKafka = async () => {
//     try {
//         await kafkaProducer.connect();
//         logger.info("Auth:: Kafka producer connected");
//     } catch (err) {
//         logger.error("Auth:: Kafka init error", { err });
//         throw err;
//     }
// };


import { Kafka, Partitioners } from "kafkajs";
import { config } from "../config";

export const kafka = new Kafka({
    clientId: config.KAFKA_CLIENT_ID,
    brokers: config.KAFKA_BROKERS,
    connectionTimeout: 10000,
    requestTimeout: 30000,
    retry: {
        initialRetryTime: 300,
        retries: 10,
    },
});

export const kafkaProducer = kafka.producer({
    createPartitioner: Partitioners.LegacyPartitioner,
    allowAutoTopicCreation: true,
});

export { initKafka } from "./initKafka"
export { shutdownKafka } from "./shutdown"
export { initKafkaConsumer, publishEvent } from "./events"