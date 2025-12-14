// import { Kafka } from "kafkajs";
// import { config } from "../config";
// import { logger } from "./logger";

// const kafka = new Kafka({
//     clientId: config.KAFKA_CLIENT_ID,
//     brokers: config.KAFKA_BROKERS,
// });


// export const kafkaProducer = kafka.producer()

// export const initKafka = async () => {
//     try {
//         await kafkaProducer.connect()
//         logger.info("Categories:: Kafka producer connected");
//     } catch (err) {
//         logger.error("Categories:: Kafka init error", { err });
//         throw err;
//     }
// }

// export const publishEvent = async (topic: string, message: object) => {
//     const payload = { value: JSON.stringify(message) };
//     await kafkaProducer.send({ topic, messages: [payload] });
// };
