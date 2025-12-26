import dotenv from "dotenv";
import { Kafka, type EachMessagePayload } from "kafkajs"; 

dotenv.config();

const kafka = new Kafka({
  clientId: "notification-service",
  brokers: ["localhost:9092"], 
});

const consumer = kafka.consumer({ groupId: "notification-group" });

const startConsumer = async () => {
  try {
    await consumer.connect();
    console.log("✅ Notification Service Connected to Kafka");

    // --- SUBSCRIBE TO MULTIPLE TOPICS ---
    // 1. Listen for new jobs (Existing)
    await consumer.subscribe({ topic: "job-posted", fromBeginning: true });
    
    // 2. Listen for new applications (New)
    await consumer.subscribe({ topic: "application-received", fromBeginning: true });

    await consumer.run({
      eachMessage: async ({ topic, partition, message }: EachMessagePayload) => {
        const messageValue = message.value?.toString();
        
        if (messageValue) {
          const data = JSON.parse(messageValue);

          // --- HANDLE DIFFERENT EVENTS ---
          if (topic === "job-posted") {
             console.log("---------------------------------------------------");
             console.log(`📢 NEW JOB ALERT!`);
             console.log(`   Title: ${data.title}`);
             console.log(`   Company: ${data.company}`);
             console.log("---------------------------------------------------");
          } 
          
          else if (topic === "application-received") {
             console.log("---------------------------------------------------");
             console.log("🔔 RECRUITER NOTIFICATION: New Applicant!");
             console.log(`   📨 Job ID: ${data.job_id}`);
             console.log(`   👤 Applicant ID: ${data.applicant_id}`);
             console.log(`   🏢 Recruiter ID: ${data.recruiter_id}`);
             console.log(`   📅 Time: ${new Date().toLocaleString()}`);
             console.log("---------------------------------------------------");
             // Here you would trigger: sendEmail(recruiterEmail, ...)
          }
        }
      },
    });

  } catch (error) {
    console.error("❌ Error starting Notification Service:", error);
  }
};

startConsumer();