export default function QueuesPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Queues</h1>
          <p>Manage ticket queues, queue capacity, and agent assignment rules.</p>
        </div>

        <button className="primary-button">Create Queue</button>
      </div>

      <section className="card">
        <h3>Queue List</h3>

        <div className="simple-list">
          <div>
            <strong>Account Queue</strong>
            <p>Handles login, password, and account access issues.</p>
          </div>

          <div>
            <strong>Billing Queue</strong>
            <p>Handles invoices, payment issues, and subscription questions.</p>
          </div>

          <div>
            <strong>Technical Queue</strong>
            <p>Handles product bugs, integrations, and technical troubleshooting.</p>
          </div>

          <div>
            <strong>Senior Queue</strong>
            <p>Handles escalated and high-impact tickets.</p>
          </div>
        </div>
      </section>
    </div>
  );
}