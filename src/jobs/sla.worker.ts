import { Worker } from "bullmq";
import { ticketRepositoryFactory } from "../container/TicketRepositoryFactory.js";
import { userRepositoryFactory } from "../container/UserRepositoryFactory.js";
import { notificationRepositryFactory } from "../container/NotificationRepositoryFactory.js";
import { createAuditLog } from "../utils/audit.js";

//todo continuar a implementacção
const slaWorker = new Worker(
    'sla-ckecks',
    async () => {
        const now = new Date();

        // find ticket that breached response SLA
        const responseBreached = await ticketRepositoryFactory.getAllSLaWorker();

        //find ticket that b reached resolution SLA
        const resolveBreached = await ticketRepositoryFactory.getAllSLaWorker();

        const AllBreached = [...responseBreached, ...resolveBreached];

        const uniqueIds = new Set<string>();
        const uniqueBreached = AllBreached.filter((t) => {
            if (uniqueIds.has(t.id)) return false;
            uniqueIds.add(t.id);
            return true;
        });

        // mark scaleted
        for (const ticket of uniqueBreached) {
            await ticketRepositoryFactory.updateStatusIscaled(ticket.id);


            await createAuditLog({
                action: 'SLA_ESCALETED',
                entity: 'Ticket',
                entityId: ticket.id,
                detailsMetadata: { ticketNunber: ticket.ticketnumber, priority: ticket.priority }
            })

            const leaders = await userRepositoryFactory.findManyUserWithRoleTeamLeadAndAdmin();


            for (const leader of leaders) {
                await notificationRepositryFactory.create({
                    userId: leader.id,
                    title: 'SLA Breached',
                    message: `Ticket ${ticket.ticketnumber} has is breached`,
                    type: "STATUS_UPDATED",
                    metadata: { ticketId: ticket.id, ticketNumber: ticket.ticketnumber }
                });
                
            }


        }






    }
)