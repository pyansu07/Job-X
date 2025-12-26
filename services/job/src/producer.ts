import { Kafka, Producer } from "kafkajs";

let producer: Producer;

export const connectKafka = async () => {
  const kafka = new Kafka({
    clientId: "job-service",
    brokers: [process.env.KAFKA_BROKER || "kafka:9092"], // Use 'kafka' hostname for Docker
  });

  producer = kafka.producer();
  await producer.connect();
  console.log("✅ Kafka Producer Connected");
};

export const publishJobPosted = async (jobData: any) => {
  if (!producer) return;

  try {
    await producer.send({
      topic: "job-posted",
      messages: [{ value: JSON.stringify(jobData) }],
    });
    console.log(`🚀 Event Emitted: 'job-posted' for ${jobData.title}`);
  } catch (error) {
    console.error("❌ Kafka Publish Error:", error);
  }
};