import { Queue } from 'bullmq';
import { bullMqConnection } from '../config/redis.js';

export const slaQueue = new Queue('sla-checks', {
    connection: bullMqConnection
})