import type { DashBoardRepository } from "../repository/DashBoardRepository.js";
import type { TicketRepository } from "../repository/TicketRepository.js";

export class DashBoardService {

    constructor(
        private readonly dashboardRepository: DashBoardRepository,
        private readonly ticketRepository: TicketRepository
    ) {}

    async getAdminDashboard() {
        const [
            totalTickets,
            openTickets,
            assignedTickets,
            inProgressTickets,
            resolvedTickets,
            closedTickets,
            urgentTickets,
            ascalatedTickets,
        ] = await Promise.all([
            this.ticketRepository.count(),
            this.ticketRepository.count({status: "OPEN"}),
            this.ticketRepository.count({status: "ASSIGNED"}),
            this.ticketRepository.count({status: "IN_PROGRESS"}),
            this.ticketRepository.count({status: "RESOLVED"}),
            this.ticketRepository.count({status: "CLOSED"}),
            this.ticketRepository.count({priority: "URGENT"}),
            this.ticketRepository.count({status: "ESCALATED"})
        ])
    }
}