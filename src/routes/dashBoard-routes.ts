import { Router } from "express";
import { DashboardController } from "../controller/DashBoardController.js";

export const dashboardRoutes = Router()
export const dashboardRoute = new DashboardController()


/**
 * @swagger
 * /api/helpDesk/dashboard/:
 *   get:
 *     summary: Obtém métricas do dashboard administrativo
 *     description: Retorna contadores de tickets por status e prioridade, quantidade de agentes online via Redis e médias de tempo de resposta e resolução em minutos.
 *     tags:
 *       - Dashboard
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Métricas do dashboard retornadas com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AdminDashboardResponse'
 *       401:
 *         description: Não autorizado (Token ausente, inválido ou falha de validação).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Algo de errado"
 *               statusCode: 401
 *       403:
 *         description: Acesso negado (caso utilize middleware de permissão para admin/gestor).
 */
dashboardRoutes.get('/dashboard/', dashboardRoute.getAdminDashboard);


