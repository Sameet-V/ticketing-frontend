import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import TicketsPage from "./pages/TicketsPage";
import DashboardPage from "./pages/DashboardPage";
import QueuesPage from "./pages/QueuesPage";
import UsersPage from "./pages/UsersPage";
import ReportsPage from "./pages/ReportsPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import { mockTickets } from "./data/mockTickets";

export default function App() {
  const [activePage, setActivePage] = useState("Tickets");
  const [tickets, setTickets] = useState(mockTickets);
  const [selectedTicket, setSelectedTicket] = useState(null);

  function handlePageChange(page) {
    setSelectedTicket(null);
    setActivePage(page);
  }

  function handleOpenTicket(ticket) {
    setSelectedTicket(ticket);
    setActivePage("Tickets");
  }

  function renderPage() {
    if (activePage === "Dashboard") return <DashboardPage />;
    if (activePage === "Tickets") {
      return (
        <TicketsPage
          tickets={tickets}
          setTickets={setTickets}
          selectedTicket={selectedTicket}
          setSelectedTicket={setSelectedTicket}
        />
      );
    }
    if (activePage === "Queues") return <QueuesPage />;
    if (activePage === "Users") return <UsersPage />;
    if (activePage === "Reports") return <ReportsPage />;
    if (activePage === "My Profile") {
      return <ProfilePage tickets={tickets} onOpenTicket={handleOpenTicket} />;
    }
    if (activePage === "Settings") return <SettingsPage />;

    return null;
  }

  return (
    <div className="app">
      <Sidebar activePage={activePage} onChangePage={handlePageChange} />

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}
