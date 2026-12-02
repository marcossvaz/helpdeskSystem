import http from 'http';
import { app } from './app.js';
import { initSocketIO } from './config/socket.js';
import { setupSocketHandlers } from './realtime/socket.server.js';
import { env } from './config/env.js';
import { logger } from './config/logger.js';

import { userServiceFactory } from './container/UserServiceFactory.js';
import { ticketServiceFactory } from './container/TicketServiceFactory.js';
import { messageServiceContainer } from './container/messageServiceContainer.js';

import { startSLACron } from './jobs/sla.cron.js';

async function startServer() {
    const httpServer = http.createServer(app);
    
    //Socket IO initialize
    const io = initSocketIO(httpServer);
    setupSocketHandlers(io, userServiceFactory, ticketServiceFactory, messageServiceContainer);

    // starta SLA cron
    startSLACron()

    httpServer.listen(env.PORT, () => {
        logger.info(`Server is running on port ${env.PORT}`);
        logger.info(`Swagger docs: http://localhost:${env.PORT}/api/docs`);
        logger.info(`Socket.IO server: http://localhost:${env.PORT}`);
        logger.info(`Environment: ${env.NODE_ENV}`);
    });
    
    // shutdown
    const shutdown = async (signal: string) => {
        logger.info(`${signal} received, shutting down`);
        io.close(() => {
            logger.info("Server closed");
            process.exit(0);
        });

        setTimeout(() => process.exit(1), 10_000).unref();
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
}

// call of back with catch
startServer().catch((err) => {
    logger.fatal({ err }, 'Failed to start server');
    process.exit(1);
});