import Badge from "../components/Badge";
import { mockTickets } from "../data/mockTickets";

export default function DashboardPage() {
  const openTickets = mockTickets.filter(
    (ticket) => ticket.status !== "Resolved"
  ).length;
  const breachedTickets = mockTickets.filter(
    (ticket) => ticket.slaStatus === "Breached"
  ).length;
  const unassignedTickets = mockTickets.filter(
    (ticket) => ticket.assignedAgent === "Unassigned"
  ).length;
  const escalatedTickets = mockTickets.filter(
    (ticket) => ticket.status === "Escalated"
  ).length;

  const metrics = [
    { label: "Open Tickets", value: openTickets, detail: "Needs attention" },
    {
      label: "SLA Breaches",
      value: breachedTickets,
      detail: "Immediate action required",
    },
    {
      label: "Unassigned Tickets",
      value: unassignedTickets,
      detail: "Waiting for an owner",
    },
    {
      label: "Escalated Tickets",
      value: escalatedTickets,
      detail: "In the senior queue",
    },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of tickets, SLA health, queue load, and escalations.</p>
        </div>
      </div>

      <div className="stats-grid">
        {metrics.map((metric) => (
          <section className="card metric-card" key={metric.label}>
            <h3>{metric.label}</h3>
            <p className="metric">{metric.value}</p>
            <p className="metric-detail">{metric.detail}</p>
          </section>
        ))}
      </div>

      <div className="dashboard-grid section-gap">
        <section className="card">
          <div className="section-heading">
            <div>
              <h3>SLA Health</h3>
              <p>Current ticket distribution by SLA status.</p>
            </div>
          </div>

          {["On Time", "Warning", "Breached"].map((status) => {
            const count = mockTickets.filter(
              (ticket) => ticket.slaStatus === status
            ).length;
            const percentage = Math.round(
              (count / mockTickets.length) * 100
            );

            return (
              <div className="progress-row" key={status}>
                <div className="progress-label">
                  <span>{status}</span>
                  <strong>{count}</strong>
                </div>
                <div className="progress-track">
                  <span
                    className={`progress-fill progress-${status
                      .toLowerCase()
                      .replace(" ", "-")}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Recent Tickets</h3>
              <p>Latest activity across support queues.</p>
            </div>
          </div>

          <div className="activity-list">
            {mockTickets.slice(-4).reverse().map((ticket) => (
              <div className="activity-item" key={ticket.id}>
                <div>
                  <strong>{ticket.id}</strong>
                  <p>{ticket.subject}</p>
                </div>
                <Badge
                  label={ticket.status}
                  type={`status-${ticket.status.toLowerCase()}`}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
