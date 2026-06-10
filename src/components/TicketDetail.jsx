import Badge from "./Badge";
export default function TicketDetail({ ticket, onBack, onUpdateTicket }) {
  return (
    <div>
      <button className="back-button" onClick={onBack}>
        ← Back to tickets
      </button>

      <div className="detail-header">
        <div>
          <p className="muted">{ticket.id}</p>
          <h1>{ticket.subject}</h1>
        </div>

        <div className="header-badges">
          <Badge
            label={ticket.priority} 
            type={`priority-${ticket.priority.toLowerCase()}`}
          />
          <Badge
            label={ticket.status}
            type={`status-${ticket.status.toLowerCase()}`}
          />
          <Badge
            label={ticket.slaStatus}
            type={`sla-${ticket.slaStatus.toLowerCase().replace(" ", "-")}`}
          />
          {ticket.isVip && <Badge label="VIP" type="vip" />}
        </div>
      </div>

      <div className="detail-grid">
        <section className="card">
          <h3>Ticket Details</h3>
          <div className="form-row">
  <label>Priority</label>
  <select
    value={ticket.priority}
    onChange={(e) =>
      onUpdateTicket(ticket.id, "priority", e.target.value)
    }
  >
    <option>Critical</option>
    <option>High</option>
    <option>Medium</option>
    <option>Low</option>
  </select>
</div>

<div className="form-row">
  <label>Status</label>
  <select
    value={ticket.status}
    onChange={(e) =>
      onUpdateTicket(ticket.id, "status", e.target.value)
    }
  >
    <option>Open</option>
    <option>Pending</option>
    <option>Resolved</option>
    <option>Escalated</option>
  </select>
</div>

<div className="form-row">
  <label>Assigned Agent</label>
  <select
    value={ticket.assignedAgent}
    onChange={(e) =>
      onUpdateTicket(ticket.id, "assignedAgent", e.target.value)
    }
  >
    <option>Aanya</option>
    <option>Rahul</option>
    <option>Priya</option>
    <option>Unassigned</option>
  </select>
</div>

<div className="form-row">
  <label>Queue</label>
  <select
    value={ticket.queue}
    onChange={(e) =>
      onUpdateTicket(ticket.id, "queue", e.target.value)
    }
  >
    <option>Account Queue</option>
    <option>Billing Queue</option>
    <option>Technical Queue</option>
    <option>Senior Queue</option>
  </select>
</div>

<p><strong>Category:</strong> {ticket.category}</p>
<p><strong>Created At:</strong> {ticket.createdAt}</p>
        </section>

        <section className="card">
          <h3>Customer Info</h3>
          <p><strong>Name:</strong> {ticket.customer}</p>
          <p><strong>Email:</strong> {ticket.requesterEmail}</p>
          <p><strong>VIP:</strong> {ticket.isVip ? "Yes" : "No"}</p>
        </section>

        <section className="card">
          <h3>SLA Info</h3>
          <p><strong>Status:</strong> {ticket.slaStatus}</p>
          <p><strong>First Response:</strong> 15 mins target</p>
          <p><strong>Resolution:</strong> 4 hours target</p>
        </section>

        <section className="card">
          <h3>AI Assist</h3>
          <p><strong>Detected Intent:</strong> Password reset issue</p>
          <p><strong>Confidence:</strong> 84%</p>
          <p><strong>Suggested Action:</strong> Send KB-grounded reply</p>
        </section>
      </div>

      <section className="card full-width">
        <h3>Conversation</h3>
        <div className="message customer-message">
          <strong>Customer:</strong>
          <p>
            Hi, I tried resetting my password three times but the reset link is
            not working. Please help.
          </p>
        </div>

        <div className="message ai-message">
          <strong>AI Draft:</strong>
          <p>
            Hi, sorry for the trouble. Password reset links expire after a short
            time. Please try generating a new reset link and use it within 15
            minutes.
          </p>
        </div>
      </section>
    </div>
  );
}