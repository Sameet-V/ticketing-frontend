export default function DashboardPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of tickets, SLA health, queue load, and escalations.</p>
        </div>
      </div>

      <div className="stats-grid">
        <section className="card">
          <h3>Open Tickets</h3>
          <p className="metric">24</p>
        </section>

        <section className="card">
          <h3>SLA Breaches</h3>
          <p className="metric">3</p>
        </section>

        <section className="card">
          <h3>Unassigned Tickets</h3>
          <p className="metric">7</p>
        </section>

        <section className="card">
          <h3>Escalated Tickets</h3>
          <p className="metric">5</p>
        </section>
      </div>

      <section className="card full-width section-gap">
        <h3>Recent Activity</h3>
        <p>Recent ticket updates, assignments, and SLA warnings will appear here.</p>
      </section>
    </div>
  );
}