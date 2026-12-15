import type { NextFunction, Request, Response } from 'express';
import { dashboardServiceContainer } from '../container/DashBoardServiceContainer.js';
import { ZodError } from 'zod';
import { AppError } from '../utils/AppError.js';

export class DashboardController {
    getAdminDashboard = async (_req: Request, res: Response, next: NextFunction) => {
        try {
            const result = await dashboardServiceContainer.getAdminDashboard();
            res.status(200).json(result);
        } catch(err) {
            if(err instanceof ZodError) {
                return new AppError("Algo de errado", 401);
            }

            return next(err);
        }
    }
}