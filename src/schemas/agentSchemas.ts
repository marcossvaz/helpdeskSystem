import z from "zod";

export const agent_statutes = [
    "AVAILABLE",
    "BUSY",
    "OFFLINE"] as const;

export type AgentStatus = (typeof agent_statutes[number]);

export const updateaAgentStatusSchema = z.object({
    status: z.enum(agent_statutes)
})