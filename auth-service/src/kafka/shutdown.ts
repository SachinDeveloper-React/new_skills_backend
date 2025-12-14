import { kafkaProducer } from "./index";

export const shutdownKafka = async () => {
    await kafkaProducer.disconnect();
};
