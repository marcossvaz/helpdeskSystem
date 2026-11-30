import { Queue } from "bullmq";
import { bullMqConnection } from "../config/redis.js";

export interface notificationJobData {
    userId: string;
    title: string;
    message: string;
    type: string;
    metadata?: Record<string, any>;
}

export const notificationQueue = new Queue('notifications', {
    connection: bullMqConnection,
})