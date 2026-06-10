import { useState } from "react";
import { mockTickets } from "../data/mockTickets";
import TicketTable from "../components/TicketTable";
import TicketDetail from "../components/TicketDetail";
import ChatbotPanel from "../components/ChatbotPanel";

export default function TicketsPage() {
  const [tickets, setTickets] = useState(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState(null);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [priorityFilter, setPriorityFilter] = useState("All Priorities");
  const [isChatbotOpen, setIsChatbotOpen] = useState(true);
  const [chatbotTicket, setChatbotTicket] = useState(null);

  function updateTicket(ticketId, field, value) {
    const updatedTickets = tickets.map((ticket) => {
      if (ticket.id === ticketId) {
        return {
          ...ticket,
          [field]: value,
        };
      }

      return ticket;
    });

    setTickets(updatedTickets);

    const updatedSelectedTicket = updatedTickets.find(
      (ticket) => ticket.id === ticketId
    );

    setSelectedTicket(updatedSelectedTicket);
  }

  const filteredTickets = tickets.filter((ticket) => {
    const searchMatch =
      ticket.id.toLowerCase().includes(searchText.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchText.toLowerCase()) ||
      ticket.customer.toLowerCase().includes(searchText.toLowerCase());

    const statusMatch =
      statusFilter === "All Statuses" || ticket.status === statusFilter;

    const priorityMatch =
      priorityFilter === "All Priorities" || ticket.priority === priorityFilter;

    return searchMatch && statusMatch && priorityMatch;
  });

  if (selectedTicket) {
    return (
      <TicketDetail
        ticket={selectedTicket}
        onBack={() => setSelectedTicket(null)}
        onUpdateTicket={updateTicket}
      />
    );
  }
  console.log("Status filter:", statusFilter);
  console.log("Priority filter:", priorityFilter);
  console.log("Filtered tickets:", filteredTickets);
  return (
  <div className={`tickets-page-layout ${!isChatbotOpen ? "chatbot-is-collapsed" : ""}`}>
    <div className="tickets-left-panel">
      <div className="page-header">
        <div>
          <h1>Tickets</h1>
          <p>Manage customer support tickets, SLA status, and assignments.</p>
        </div>

        <button className="primary-button">Create Ticket</button>
      </div>

      <div className="filters">
        <input
          placeholder="Search tickets..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option>All Statuses</option>
          <option>Open</option>
          <option>Pending</option>
          <option>Resolved</option>
          <option>Escalated</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option>All Priorities</option>
          <option>Critical</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      <TicketTable
        tickets={filteredTickets}
        onSelectTicket={setSelectedTicket}
        onAskAI={(ticket) => {
          setChatbotTicket(ticket);
          setIsChatbotOpen(true);
        }
      }
      />
    </div>

    <ChatbotPanel
      selectedTicket={chatbotTicket}
      isOpen={isChatbotOpen}
      onToggle={() => setIsChatbotOpen(!isChatbotOpen)}
    />
  </div>
);
}