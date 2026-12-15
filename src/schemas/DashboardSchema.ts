import { Role, UserStatus, AgentStatus } from "../generated/prisma/enums.js";

import z from "zod";

export const dashboardInputUserSchema = z.object({
    name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres").max(50, "O nome é muito longo"),
    email: z.email("Formato de e-mail inválido"),
    password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
    role: z.enum(Role).optional(),
    status: z.enum(UserStatus).optional(),
    agentStatus: z.enum(AgentStatus).nullable().optional(),
})