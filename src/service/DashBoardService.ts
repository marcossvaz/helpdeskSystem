import { redis } from "../config/redis.js";
import type { DashBoardRepository } from "../repository/DashBoardRepository.js";
import type { TicketRepository } from "../repository/TicketRepository.js";

export class DashBoardService {

    constructor(
        private readonly dashboardRepository: DashBoardRepository,
        private readonly ticketRepositoryContainer: TicketRepository
    ) { }

    async getAdminDashboard() {
        const [
            totalTickets,
            openTickets,
            assignedTickets,
            inProgressTickets,
            resolvedTickets,
            closedTickets,
            urgentTickets,
            escalatedTickets,
        ] = await Promise.all([
            this.ticketRepositoryContainer.count(),
            this.ticketRepositoryContainer.count({ status: "OPEN" }),
            this.ticketRepositoryContainer.count({ status: "ASSIGNED" }),
            this.ticketRepositoryContainer.count({ status: "IN_PROGRESS" }),
            this.ticketRepositoryContainer.count({ status: "RESOLVED" }),
            this.ticketRepositoryContainer.count({ status: "CLOSED" }),
            this.ticketRepositoryContainer.count({ priority: "URGENT" }),
            this.ticketRepositoryContainer.count({ status: "ESCALATED" })
        ])

        let onlineAgents = 0;
        try {
            const keys = await redis.keys('online:*');
            onlineAgents = keys.length;
        } catch (_) {
            onlineAgents = 0;
        }

        // processo de calcular o tempo de respostas do atendimendo
        const ticketWithResponse = await this.ticketRepositoryContainer.getAll({
            firstResponseAt: { not: null }
        });

        let totalMinutes = 0;

        for (const ticket of ticketWithResponse) {
            if (ticket.firstResponseAt && ticket.AssisgnedAgentId) {
                const diferenteInMs = ticket.firstResponseAt?.getTime() - ticket.createdAt.getTime()

                totalMinutes += diferenteInMs / 1000 / 60;
            }
        }

        const avgFirstResponseInMinutes = ticketWithResponse.length > 0 
            ? Math.round(totalMinutes / ticketWithResponse.length)
            : 0;
        

        const ticketResovled = await this.ticketRepositoryContainer.getAll({
            status: { equals: 'RESOLVED'}
        })

        
    }
}