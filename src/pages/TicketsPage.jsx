import { useState } from "react";
import { mockTickets } from "../data/mockTickets";
import TicketTable from "../components/TicketTable";
import TicketDetail from "../components/TicketDetail";
import ChatbotPanel from "../components/ChatbotPanel";

const ALL_STATUSES = "All Statuses";
const ALL_PRIORITIES = "All Priorities";

function createTicketId(tickets) {
  const highestNumber = tickets.reduce((highest, ticket) => {
    const ticketNumber = Number(ticket.id.replace("TKT-", ""));
    return Number.isNaN(ticketNumber) ? highest : Math.max(highest, ticketNumber);
  }, 0);

  return `TKT-${highestNumber + 1}`;
}

function getCurrentDateTime() {
  const now = new Date();
  const pad = (value) => String(value).padStart(2, "0");

  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate()
  )} ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [isCreatingTicket, setIsCreatingTicket] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState(ALL_STATUSES);
  const [priorityFilter, setPriorityFilter] = useState(ALL_PRIORITIES);
  const [isChatbotOpen, setIsChatbotOpen] = useState(true);
  const [chatbotTicket, setChatbotTicket] = useState(null);

  function updateTicket(ticketId, field, value) {
    const updateMatchingTicket = (ticket) =>
      ticket?.id === ticketId ? { ...ticket, [field]: value } : ticket;

    if (isCreatingTicket) {
      setSelectedTicket(updateMatchingTicket);
      return;
    }

    setTickets((currentTickets) =>
      currentTickets.map(updateMatchingTicket)
    );
    setSelectedTicket(updateMatchingTicket);
    setChatbotTicket(updateMatchingTicket);
  }

  function handleAskAI(ticket) {
    setChatbotTicket(ticket);
    setIsChatbotOpen(true);
  }

  function handleCreateTicket() {
    setSelectedTicket({
      id: createTicketId(tickets),
      subject: "",
      customer: "",
      requesterEmail: "",
      category: "General",
      priority: "Medium",
      status: "Open",
      assignedAgent: "Unassigned",
      queue: "General Queue",
      slaStatus: "On Time",
      createdAt: getCurrentDateTime(),
      isVip: false,
    });
    setIsCreatingTicket(true);
  }

  function handleCloseTicketDetail() {
    setSelectedTicket(null);
    setIsCreatingTicket(false);
  }

  function handleSaveNewTicket(ticket) {
    setTickets((currentTickets) => [...currentTickets, ticket]);
    setSelectedTicket(null);
    setIsCreatingTicket(false);
  }

  const normalizedSearch = searchText.trim().toLowerCase();

  const filteredTickets = tickets.filter((ticket) => {
    const searchMatch =
      ticket.id.toLowerCase().includes(normalizedSearch) ||
      ticket.subject.toLowerCase().includes(normalizedSearch) ||
      ticket.customer.toLowerCase().includes(normalizedSearch);

    const statusMatch =
      statusFilter === ALL_STATUSES || ticket.status === statusFilter;

    const priorityMatch =
      priorityFilter === ALL_PRIORITIES ||
      ticket.priority === priorityFilter;

    return searchMatch && statusMatch && priorityMatch;
  });

  if (selectedTicket) {
    return (
      <TicketDetail
        ticket={selectedTicket}
        isNew={isCreatingTicket}
        onBack={handleCloseTicketDetail}
        onUpdateTicket={updateTicket}
        onSave={handleSaveNewTicket}
      />
    );
  }

  return (
    <div
      className={`tickets-page-layout ${
        !isChatbotOpen ? "chatbot-is-collapsed" : ""
      }`}
    >
      <div className="tickets-left-panel">
        <div className="page-header">
          <div>
            <h1>Tickets</h1>
            <p>Manage customer support tickets, SLA status, and assignments.</p>
          </div>

          <button
            type="button"
            className="primary-button"
            onClick={handleCreateTicket}
          >
            Create Ticket
          </button>
        </div>

        <div className="filters">
          <input
            type="search"
            aria-label="Search tickets"
            placeholder="Search tickets..."
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option>{ALL_STATUSES}</option>
            <option>Open</option>
            <option>Pending</option>
            <option>Resolved</option>
            <option>Escalated</option>
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(event) => setPriorityFilter(event.target.value)}
          >
            <option>{ALL_PRIORITIES}</option>
            <option>Critical</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <TicketTable
          tickets={filteredTickets}
          onSelectTicket={setSelectedTicket}
          onAskAI={handleAskAI}
        />
      </div>

      <ChatbotPanel
        selectedTicket={chatbotTicket}
        isOpen={isChatbotOpen}
        onToggle={() => setIsChatbotOpen((currentValue) => !currentValue)}
      />
    </div>
  );
}
