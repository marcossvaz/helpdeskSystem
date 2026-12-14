import { Job, Worker } from "bullmq";
import type { notificationJobData } from "./notification.queue.js";
import { notificationServiceContainer } from "../container/NotificationServiceFactory.js";
import type { NotificationType } from "../generated/prisma/enums.js";
import { getIo } from "../config/socket.js";
import { logger } from "../config/logger.js";
import { bullMqConnection } from "../config/redis.js";

const notifcationWorker = new Worker(
    'notification',
    async (job: Job<notificationJobData>) => {
        const { userId, title, message, type, metadata } = job.data;

        const notification = await notificationServiceContainer.create({
            userId,
            title,
            message,
            type: type as NotificationType,
            metadata: metadata ?? undefined
        })

        try {
            const io = getIo();
            io.to(`user:${userId}`).emit('notification_received', notification);
        } catch(_) {
            // socket is not inicialization
        }

        logger.info({userId, type}, "Notificação processada")
    },
    {connection: bullMqConnection}
)

notifcationWorker.on('failed', (job, err) => {
    logger.error({jobId: job?.id, err}, 'Notification job failed');
});

export default notifcationWorker;