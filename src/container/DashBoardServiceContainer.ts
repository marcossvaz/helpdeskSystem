import { DashBoardService } from "../service/DashBoardService.js";
import { dashboardRepositoryContainer } from "../container/DashBoardRepositoryContainer.js";
import { ticketRepositoryFactory } from "./TicketRepositoryFactory.js";

export const dashboardServiceContainer = new DashBoardService(
    dashboardRepositoryContainer,
    ticketRepositoryFactory
)