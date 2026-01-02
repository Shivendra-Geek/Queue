import { Worker } from "bullmq";
import { logger } from "../index.js";
import { connection } from "../queues/email.queue.js";
import sendEmail from "../lib/nodemailer.js";


const emailWorker = new Worker(`email-queue`, async (job)=>{
    try {
        logger.info(`Processing job: ${job.id}`);
        await sendEmail({
            from: 'shivendrasgeek435@gmail.com',
            to: job.data.email,
            subject: 'Hello from Nodemailer',
            text: `Hello ${job.data.name}, this is a test email!`
        });
        logger.info(`Job completed: ${job.id}`);
    } catch (error) {
        logger.error(`Job failed: ${job.id}`);
    }
},{
    connection
})

emailWorker.on("completed", job => {
  console.log(`Job event ${job.id} completed`);
});

emailWorker.on("failed", (job, err) => {
  console.log(`Job event ${job.id} failed:`, err.message);
});

