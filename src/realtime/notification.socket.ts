// realtime/agent.handlers.ts
import { z } from "zod";

import { logger } from "../config/logger.js";
import type { UserService } from "../service/UserService.js";
import type { AppSocket } from "../types/socket.js";

type Ack = (result: { ok: boolean; error?: string }) => void;

// types ------------------deixas nos suas respectivas pastas
const AGENT_STATUSES = ["AVAILABLE", "BUSY", "OFFLINE"] as const;
const statusSchema = z.object({ status: z.enum(AGENT_STATUSES) });

export function registerAgentHandlers(
    socket: AppSocket, 
    userService: UserService
) {
    socket.on("update_agent_status", async (data: unknown, ack?: Ack) => {
        try {
            const { id: userId, role } = socket.data.user;
            const parsed = statusSchema.safeParse(data);

            if(!parsed.success) {
                return ack?.({ok: false, error: "Status inválido"});
            }
    
            const { status } = parsed.data;

            await userService.updateAgentStatus(userId ,role, status);

            // mantém o socket em sincronia com o banco
            socket.data.user.agentStatus = status;

            socket.to("staff").emit("agent_status_changed", { userId, agentStatus: status });

            logger.info({agentId: socket.data.user.id, status: parsed.data.status })
            ack?.({ ok: true });
        } catch (err) {
            logger.error({ err }, "Erro ao atuzalir o status do agente");
            ack?.({ ok: false, error: "Não foi possível atualizar o status" });
        }
    });
}