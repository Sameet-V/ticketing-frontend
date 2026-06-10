import Badge from "./Badge";

export default function TicketTable({ tickets, onSelectTicket, onAskAI }) {
  return (
    <div className="table-card">
      <table>
        <thead>
          <tr>
            <th>Ticket ID</th>
            <th>Subject</th>
            <th>Customer</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Assigned Agent</th>
            <th>SLA</th>
            <th>AI</th>
          </tr>
        </thead>

        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id} onClick={() => onSelectTicket(ticket)}>
              <td>{ticket.id}</td>

              <td>
                <div className="subject-cell">
                  <strong>{ticket.subject}</strong>
                  {ticket.isVip && <Badge label="VIP" type="vip" />}
                </div>
              </td>

              <td>{ticket.customer}</td>

              <td>
                <Badge
                  label={ticket.priority}
                  type={`priority-${ticket.priority.toLowerCase()}`}
                />
              </td>

              <td>
                <Badge
                  label={ticket.status}
                  type={`status-${ticket.status.toLowerCase()}`}
                />
              </td>

              <td>{ticket.assignedAgent}</td>

              <td>
                <Badge
                  label={ticket.slaStatus}
                  type={`sla-${ticket.slaStatus
                    .toLowerCase()
                    .replace(" ", "-")}`}
                />
              </td>

              <td>
                <button
                  className="ai-row-button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAskAI(ticket);
                  }}
                >
                  Ask AI
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}