import {Router} from 'express';
import { userRoute } from './User-routes.js';
import { ticketCategoryRoutes } from './TicketCategory-routes.js';
import { ticketRoutes } from './Ticket-routes.js';
import { auditLogRoutes } from './AuditLog-routes.js';
import { authRoutes } from './auth-routes.js';
import { routesMessages } from './message-routes.js';
import { notificationRoutes } from './notification-routes.js';
import { dashboardRoutes } from './dashBoard-routes.js';

const routes = Router();

const routesAll = routes

// _______________ALLROUTES______________;
routesAll.use(userRoute);
routesAll.use(ticketCategoryRoutes);
routesAll.use(ticketRoutes);
routesAll.use(auditLogRoutes);
routesAll.use(authRoutes);
routesAll.use(routesMessages);
routesAll.use(notificationRoutes)
routesAll.use(dashboardRoutes)

export default routesAll;