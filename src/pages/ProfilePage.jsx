import Badge from "../components/Badge";

const currentUser = {
  id: "EMP-1042",
  name: "Ajay Sharma",
  email: "ajay.sharma@kylas.com",
  role: "Customer Support Agent",
  department: "Customer Success",
  team: "Account Support",
  initials: "AS",
  isActive: true,
  queue: "Account Queue",
  currentLoad: 5,
  queueLimit: 12,
  ticketAgentName: "Ajay",
};

const notifications = [
  {
    id: 1,
    title: "Ticket assigned",
    message: "Rahul assigned a password reset issue to you.",
    ticketId: "TKT-4821",
    time: "5 min ago",
    isRead: false,
  },
  {
    id: 2,
    title: "Ticket updated",
    message: "The priority was changed from Medium to High.",
    ticketId: "TKT-4821",
    time: "18 min ago",
    isRead: false,
  },
  {
    id: 3,
    title: "New customer message",
    message: "The customer added more details about the reset link.",
    ticketId: "TKT-4821",
    time: "42 min ago",
    isRead: true,
  },
  {
    id: 4,
    title: "You were mentioned",
    message: "Priya mentioned you in an internal ticket note.",
    ticketId: "TKT-4824",
    time: "1 hour ago",
    isRead: true,
  },
];

const activityLog = [
  {
    id: 1,
    action: "Replied to customer",
    ticketId: "TKT-4821",
    timestamp: "Today, 10:34",
    details: "Shared password reset troubleshooting steps.",
  },
  {
    id: 2,
    action: "Edited ticket priority",
    ticketId: "TKT-4821",
    timestamp: "Today, 09:58",
    details: "Changed priority from Medium to High.",
  },
  {
    id: 3,
    action: "Closed ticket",
    ticketId: "TKT-4826",
    timestamp: "Yesterday, 16:20",
    details: "Confirmed that both workspace users were added.",
  },
  {
    id: 4,
    action: "Reassigned ticket",
    ticketId: "TKT-4824",
    timestamp: "Yesterday, 14:05",
    details: "Moved the ticket to Priya in Technical Queue.",
  },
  {
    id: 5,
    action: "Created ticket",
    ticketId: "TKT-4821",
    timestamp: "June 2, 09:14",
    details: "Created the ticket from an incoming support request.",
  },
];

function ProfileTicketRow({ ticket, showStatus = true, onAction }) {
  return (
    <div
      className={`profile-ticket-row ${
        showStatus ? "profile-ticket-current" : "profile-ticket-past"
      }`}
    >
      <div className="profile-ticket-main">
        <strong>{ticket.id}</strong>
        <p>{ticket.subject}</p>
      </div>

      <span>{ticket.customer}</span>

      <Badge
        label={ticket.priority}
        type={`priority-${ticket.priority.toLowerCase()}`}
      />

      {showStatus ? (
        <Badge
          label={ticket.status}
          type={`status-${ticket.status.toLowerCase()}`}
        />
      ) : (
        <span className="profile-ticket-date">{ticket.createdAt}</span>
      )}

      {showStatus && (
        <Badge
          label={ticket.slaStatus}
          type={`sla-${ticket.slaStatus.toLowerCase().replace(" ", "-")}`}
        />
      )}

      <div className="profile-ticket-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => onAction(ticket)}
        >
          View
        </button>
      </div>
    </div>
  );
}

export default function ProfilePage({ tickets, onOpenTicket }) {
  const assignedTickets = tickets.filter(
    (ticket) => ticket.assignedAgent === currentUser.ticketAgentName
  );
  const currentTickets = assignedTickets.filter((ticket) =>
    ["Open", "Pending", "Escalated"].includes(ticket.status)
  );
  const pastTickets = assignedTickets.filter((ticket) =>
    ["Resolved", "Closed"].includes(ticket.status)
  );
  const workloadPercentage = Math.round(
    (currentUser.currentLoad / currentUser.queueLimit) * 100
  );

  function handleTicketAction(ticket) {
    onOpenTicket(ticket);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Profile</h1>
          <p>Review your workload, notifications, and recent support activity.</p>
        </div>
      </div>

      <section className="card profile-card">
        <div className="profile-avatar" aria-hidden="true">
          {currentUser.initials}
        </div>

        <div className="profile-summary">
          <div className="profile-name-row">
            <div>
              <h2>{currentUser.name}</h2>
              <p>{currentUser.role}</p>
            </div>
            <Badge
              label={currentUser.isActive ? "Active" : "Inactive"}
              type={currentUser.isActive ? "profile-active" : ""}
            />
          </div>

          <div className="profile-details">
            <div>
              <span>Employee ID</span>
              <strong>{currentUser.id}</strong>
            </div>
            <div>
              <span>Email</span>
              <strong>{currentUser.email}</strong>
            </div>
            <div>
              <span>Department</span>
              <strong>{currentUser.department}</strong>
            </div>
            <div>
              <span>Team</span>
              <strong>{currentUser.team}</strong>
            </div>
            <div>
              <span>Assigned queue</span>
              <strong>{currentUser.queue}</strong>
            </div>
          </div>

          <div className="profile-workload">
            <div className="profile-workload-label">
              <span>Current workload</span>
              <strong>
                {currentUser.currentLoad} / {currentUser.queueLimit} tickets
              </strong>
            </div>
            <div className="progress-track">
              <span
                className="progress-fill"
                style={{ width: `${workloadPercentage}%` }}
              />
            </div>
          </div>

          <div className="profile-buttons">
            <button type="button" className="primary-button">
              Edit Profile
            </button>
            <button type="button" className="secondary-button">
              Change Avatar
            </button>
          </div>
        </div>
      </section>

      <section className="card section-gap">
        <div className="section-heading">
          <div>
            <h3>Current Tickets</h3>
            <p>Active tickets currently assigned to you.</p>
          </div>
          <span className="section-count">{currentTickets.length}</span>
        </div>

        <div className="profile-ticket-list">
          {currentTickets.length > 0 ? (
            currentTickets.map((ticket) => (
              <ProfileTicketRow
                key={ticket.id}
                ticket={ticket}
                onAction={handleTicketAction}
              />
            ))
          ) : (
            <p className="empty-state">No active tickets are assigned to you.</p>
          )}
        </div>
      </section>

      <section className="card section-gap">
        <div className="section-heading">
          <div>
            <h3>Past Tickets</h3>
            <p>Resolved tickets that you previously handled.</p>
          </div>
          <span className="section-count">{pastTickets.length}</span>
        </div>

        <div className="profile-ticket-list">
          {pastTickets.length > 0 ? (
            pastTickets.map((ticket) => (
              <ProfileTicketRow
                key={ticket.id}
                ticket={ticket}
                showStatus={false}
                onAction={handleTicketAction}
              />
            ))
          ) : (
            <p className="empty-state">No resolved tickets to show yet.</p>
          )}
        </div>
      </section>

      <div className="profile-lower-grid section-gap">
        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Notifications</h3>
              <p>Recent updates that need your attention.</p>
            </div>
          </div>

          <div className="profile-feed">
            {notifications.map((notification) => (
              <div
                className={`notification-item ${
                  notification.isRead ? "" : "notification-unread"
                }`}
                key={notification.id}
              >
                <div>
                  <strong>{notification.title}</strong>
                  <p>{notification.message}</p>
                  <span>{notification.ticketId}</span>
                </div>
                <time>{notification.time}</time>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <div className="section-heading">
            <div>
              <h3>Activity Log</h3>
              <p>Your latest actions across support tickets.</p>
            </div>
          </div>

          <div className="profile-feed">
            {activityLog.map((activity) => (
              <div className="activity-log-item" key={activity.id}>
                <div className="activity-marker" aria-hidden="true" />
                <div>
                  <strong>{activity.action}</strong>
                  <p>{activity.details}</p>
                  <span>{activity.ticketId}</span>
                </div>
                <time>{activity.timestamp}</time>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
