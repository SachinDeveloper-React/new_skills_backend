import { Kafka, Partitioners } from "kafkajs";

export const kafka = new Kafka({
    clientId: "categories-service",
    brokers: ["localhost:9094"],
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
export { pendingRequests } from "./pendingRequests"