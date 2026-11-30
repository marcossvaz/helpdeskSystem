import { Router } from "express";
import { NotificationController } from "../controller/NotificationController.js";

export const notificationRoutes = Router();
export const notificationRoute = new NotificationController();


notificationRoutes.get('/notification/getUserNotification/:userId', notificationRoute.getUserNotifications);


/**
 * @swagger
 * /api/helpDesk/notification/{notificationId}/{userId}/read:
 *   patch:
 *     summary: Marca uma notificação como lida
 *     description: Atualiza o campo isRead para true após validar o ID da notificação e conferir se pertence ao usuário informado.
 *     tags:
 *       - Notificações
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: notificationId
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: ID da notificação a ser marcada como lida
 *         example: "notif_uuid_123456"
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *           minLength: 2
 *         description: ID do usuário dono da notificação
 *         example: "user_uuid_789012"
 *     responses:
 *       200:
 *         description: Notificação marcada como lida com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/NotificationResponse'
 *       400:
 *         description: Notificação não pertence ao usuário informado ou erro de entrada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "nitidicação não bate com dados do usuário"
 *               statusCode: 400
 *       401:
 *         description: Não autorizado (Token ausente ou inválido).
 *       404:
 *         description: Notificação não encontrada ou erro interceptado como 404 no controller.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *             example:
 *               message: "Algo de errado com entradad e dados"
 *               statusCode: 404
 */
notificationRoutes.patch('/notification/:notificationId/:userId/read', notificationRoute.markAsRead);
