import Badge from "../components/Badge";
import { mockTickets } from "../data/mockTickets";

const QUEUE_DESCRIPTIONS = {
  "Account Queue": "Login, password, and account access issues.",
  "Billing Queue": "Invoices, payments, refunds, and subscriptions.",
  "Technical Queue": "Product issues, integrations, and troubleshooting.",
  "Senior Queue": "Escalated and high-impact customer issues.",
  "General Queue": "General questions and uncategorized requests.",
};

export default function QueuesPage() {
  const queues = Object.keys(QUEUE_DESCRIPTIONS).map((name) => {
    const tickets = mockTickets.filter((ticket) => ticket.queue === name);

    return {
      name,
      tickets,
      breached: tickets.filter((ticket) => ticket.slaStatus === "Breached")
        .length,
      unassigned: tickets.filter(
        (ticket) => ticket.assignedAgent === "Unassigned"
      ).length,
    };
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Queues</h1>
          <p>Monitor ticket volume, ownership, and SLA risk by queue.</p>
        </div>
      </div>

      <div className="queue-grid">
        {queues.map((queue) => (
          <section className="card queue-card" key={queue.name}>
            <div className="queue-card-header">
              <div>
                <h3>{queue.name}</h3>
                <p>{QUEUE_DESCRIPTIONS[queue.name]}</p>
              </div>
              <span className="queue-count">{queue.tickets.length}</span>
            </div>

            <div className="queue-summary">
              <span>
                <strong>{queue.breached}</strong> breached
              </span>
              <span>
                <strong>{queue.unassigned}</strong> unassigned
              </span>
            </div>

            <div className="queue-agents">
              {queue.tickets.length > 0 ? (
                queue.tickets.map((ticket) => (
                  <div className="queue-ticket" key={ticket.id}>
                    <div>
                      <strong>{ticket.id}</strong>
                      <p>{ticket.assignedAgent}</p>
                    </div>
                    <Badge
                      label={ticket.slaStatus}
                      type={`sla-${ticket.slaStatus
                        .toLowerCase()
                        .replace(" ", "-")}`}
                    />
                  </div>
                ))
              ) : (
                <p className="empty-state">No tickets in this queue.</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
