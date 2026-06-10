import Badge from "./Badge";

const CATEGORIES = ["Account", "Billing", "Technical", "General"];
const PRIORITIES = ["Critical", "High", "Medium", "Low"];
const STATUSES = ["Open", "Pending", "Resolved", "Escalated"];
const AGENTS = ["Aanya", "Rahul", "Priya", "Unassigned"];
const QUEUES = [
  "Account Queue",
  "Billing Queue",
  "Technical Queue",
  "Senior Queue",
  "General Queue",
];
const SLA_STATUSES = ["On Time", "Warning", "Breached"];

export default function TicketDetail({
  ticket,
  isNew = false,
  onBack,
  onUpdateTicket,
  onSave,
}) {
  function handleTicketChange(field, value) {
    onUpdateTicket(ticket.id, field, value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (isNew) {
      onSave(ticket);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="detail-actions">
        <button type="button" className="back-button" onClick={onBack}>
          {"\u2190"} {isNew ? "Cancel" : "Back to tickets"}
        </button>

        {isNew && (
          <button type="submit" className="primary-button">
            Save Ticket
          </button>
        )}
      </div>

      <div className="detail-header">
        <div>
          <p className="muted">{ticket.id}</p>
          <h1>{ticket.subject || "New Ticket"}</h1>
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
            <label htmlFor="ticket-subject">Subject</label>
            <input
              id="ticket-subject"
              value={ticket.subject}
              onChange={(event) =>
                handleTicketChange("subject", event.target.value)
              }
              placeholder="Describe the customer issue"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="ticket-category">Category</label>
            <select
              id="ticket-category"
              value={ticket.category}
              onChange={(event) =>
                handleTicketChange("category", event.target.value)
              }
            >
              {CATEGORIES.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="ticket-priority">Priority</label>
            <select
              id="ticket-priority"
              value={ticket.priority}
              onChange={(event) =>
                handleTicketChange("priority", event.target.value)
              }
            >
              {PRIORITIES.map((priority) => (
                <option key={priority}>{priority}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="ticket-status">Status</label>
            <select
              id="ticket-status"
              value={ticket.status}
              onChange={(event) =>
                handleTicketChange("status", event.target.value)
              }
            >
              {STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="ticket-agent">Assigned Agent</label>
            <select
              id="ticket-agent"
              value={ticket.assignedAgent}
              onChange={(event) =>
                handleTicketChange("assignedAgent", event.target.value)
              }
            >
              {AGENTS.map((agent) => (
                <option key={agent}>{agent}</option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <label htmlFor="ticket-queue">Queue</label>
            <select
              id="ticket-queue"
              value={ticket.queue}
              onChange={(event) =>
                handleTicketChange("queue", event.target.value)
              }
            >
              {QUEUES.map((queue) => (
                <option key={queue}>{queue}</option>
              ))}
            </select>
          </div>

          <p>
            <strong>Created At:</strong> {ticket.createdAt}
          </p>
        </section>

        <section className="card">
          <h3>Customer Info</h3>

          <div className="form-row">
            <label htmlFor="ticket-customer">Customer name</label>
            <input
              id="ticket-customer"
              value={ticket.customer}
              onChange={(event) =>
                handleTicketChange("customer", event.target.value)
              }
              placeholder="Customer or company name"
              required
            />
          </div>

          <div className="form-row">
            <label htmlFor="ticket-email">Requester email</label>
            <input
              id="ticket-email"
              type="email"
              value={ticket.requesterEmail}
              onChange={(event) =>
                handleTicketChange("requesterEmail", event.target.value)
              }
              placeholder="customer@example.com"
              required
            />
          </div>

          <label className="toggle-row">
            <span>
              <strong>VIP customer</strong>
              <small>Highlight this customer for priority handling.</small>
            </span>
            <input
              type="checkbox"
              checked={ticket.isVip}
              onChange={(event) =>
                handleTicketChange("isVip", event.target.checked)
              }
            />
          </label>
        </section>

        <section className="card">
          <h3>SLA Info</h3>

          <div className="form-row">
            <label htmlFor="ticket-sla">SLA status</label>
            <select
              id="ticket-sla"
              value={ticket.slaStatus}
              onChange={(event) =>
                handleTicketChange("slaStatus", event.target.value)
              }
            >
              {SLA_STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </div>

          <p>
            <strong>First Response:</strong> 15 mins target
          </p>
          <p>
            <strong>Resolution:</strong> 4 hours target
          </p>
        </section>

        <section className="card">
          <h3>AI Assist</h3>
          <p>
            <strong>Detected Intent:</strong> {ticket.category} support
          </p>
          <p>
            <strong>Confidence:</strong> 84%
          </p>
          <p>
            <strong>Suggested Action:</strong> Send KB-grounded reply
          </p>
        </section>
      </div>

      <section className="card full-width">
        <h3>Conversation Preview</h3>
        <div className="message customer-message">
          <strong>Customer:</strong>
          <p>
            {ticket.subject
              ? `Hi, I need help with this issue: ${ticket.subject}. Please let me know the next steps.`
              : "The customer message preview will appear after a subject is entered."}
          </p>
        </div>

        <div className="message ai-message">
          <strong>AI Draft:</strong>
          <p>
            {ticket.subject
              ? `Hi, thanks for contacting support about "${ticket.subject}". Our team is reviewing your request and will update you shortly.`
              : "An AI response preview will appear after a subject is entered."}
          </p>
        </div>
      </section>
    </form>
  );
}
