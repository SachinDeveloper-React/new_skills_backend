export const config = {
  PORT: process.env.PORT || 3002,
  DB_URL: process.env.DB_URL || "mongodb://localhost:27017/categories_db",
  KAFKA_BROKERS: [process.env.KAFKA_BROKERS_1 || "localhost:9094", process.env.KAFKA_BROKERS_2 || "localhost:9095"],
  KAFKA_CLIENT_ID: process.env.KAFKA_CLIENT_ID || "categories-service",
};
