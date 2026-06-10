import { mockTickets } from "../data/mockTickets";

export default function ReportsPage() {
  const resolvedTickets = mockTickets.filter(
    (ticket) => ticket.status === "Resolved"
  ).length;
  const escalatedTickets = mockTickets.filter(
    (ticket) => ticket.status === "Escalated"
  ).length;
  const onTimeTickets = mockTickets.filter(
    (ticket) => ticket.slaStatus === "On Time"
  ).length;

  const resolutionRate = Math.round(
    (resolvedTickets / mockTickets.length) * 100
  );
  const escalationRate = Math.round(
    (escalatedTickets / mockTickets.length) * 100
  );
  const slaSuccessRate = Math.round(
    (onTimeTickets / mockTickets.length) * 100
  );

  const categoryData = [...new Set(mockTickets.map((ticket) => ticket.category))]
    .map((category) => ({
      category,
      count: mockTickets.filter((ticket) => ticket.category === category)
        .length,
    }))
    .sort((first, second) => second.count - first.count);

  const priorityData = ["Critical", "High", "Medium", "Low"].map(
    (priority) => ({
      priority,
      count: mockTickets.filter((ticket) => ticket.priority === priority)
        .length,
    })
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>
            Review ticket trends, SLA performance, and workload distribution.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <section className="card metric-card">
          <h3>Resolution Rate</h3>
          <p className="metric">{resolutionRate}%</p>
          <p className="metric-detail">Tickets marked resolved</p>
        </section>

        <section className="card metric-card">
          <h3>SLA Success Rate</h3>
          <p className="metric">{slaSuccessRate}%</p>
          <p className="metric-detail">Tickets currently on time</p>
        </section>

        <section className="card metric-card">
          <h3>Escalation Rate</h3>
          <p className="metric">{escalationRate}%</p>
          <p className="metric-detail">Tickets requiring escalation</p>
        </section>

        <section className="card metric-card">
          <h3>Total Tickets</h3>
          <p className="metric">{mockTickets.length}</p>
          <p className="metric-detail">Across all support queues</p>
        </section>
      </div>

      <div className="report-grid section-gap">
        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Tickets by Category</h3>
              <p>Distribution of current support requests.</p>
            </div>
          </div>

          <div className="report-bars">
            {categoryData.map((item) => (
              <div className="report-bar-row" key={item.category}>
                <span>{item.category}</span>
                <div className="report-bar-track">
                  <span
                    className="report-bar-fill"
                    style={{
                      width: `${(item.count / mockTickets.length) * 100}%`,
                    }}
                  />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Priority Mix</h3>
              <p>Current workload grouped by urgency.</p>
            </div>
          </div>

          <div className="report-bars">
            {priorityData.map((item) => (
              <div className="report-bar-row" key={item.priority}>
                <span>{item.priority}</span>
                <div className="report-bar-track">
                  <span
                    className={`report-bar-fill priority-bar-${item.priority.toLowerCase()}`}
                    style={{
                      width: `${(item.count / mockTickets.length) * 100}%`,
                    }}
                  />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
