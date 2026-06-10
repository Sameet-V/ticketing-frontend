export default function ReportsPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Reports</h1>
          <p>View SLA performance, ticket aging, agent productivity, and escalation trends.</p>
        </div>
      </div>

      <div className="stats-grid">
        <section className="card">
          <h3>Resolution Rate</h3>
          <p className="metric">82%</p>
        </section>

        <section className="card">
          <h3>Avg First Response</h3>
          <p className="metric">18m</p>
        </section>

        <section className="card">
          <h3>Avg Resolution Time</h3>
          <p className="metric">3.4h</p>
        </section>

        <section className="card">
          <h3>Escalation Rate</h3>
          <p className="metric">12%</p>
        </section>
      </div>

      <section className="card full-width section-gap">
        <h3>Report Charts</h3>
        <p>Charts for ticket volume, SLA breaches, and agent performance will be added here.</p>
      </section>
    </div>
  );
}