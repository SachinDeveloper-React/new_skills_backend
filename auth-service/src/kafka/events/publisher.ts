import { kafkaProducer } from "..";

export const publishEvent = async (topic: string, message: object) => {
    const payload = { value: JSON.stringify(message) };
    await kafkaProducer.send({ topic, messages: [payload] });
};
