import cron from 'node-cron';

import { logger } from '../config/logger.js';
import { slaQueue } from './sla.queue.js';

export function startSLACron() {
    cron.schedule('*/10 * * * *', async () => {
        try {
            await slaQueue.add('sla-check', {}, { removeOnComplete: true, removeOnFail: 100 });
            logger.info('SLA check job enqueued');
        } catch (err) {
            logger.error({ err }, "Falha na fila(queue)");
        }
    });

    logger.info('SLA cron foi estartado');
}