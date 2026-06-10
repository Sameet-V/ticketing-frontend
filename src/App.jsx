import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import TicketsPage from "./pages/TicketsPage";
import DashboardPage from "./pages/DashboardPage";
import QueuesPage from "./pages/QueuesPage";
import UsersPage from "./pages/UsersPage";
import ReportsPage from "./pages/ReportsPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  const [activePage, setActivePage] = useState("Tickets");

  function renderPage() {
    if (activePage === "Dashboard") return <DashboardPage />;
    if (activePage === "Tickets") return <TicketsPage />;
    if (activePage === "Queues") return <QueuesPage />;
    if (activePage === "Users") return <UsersPage />;
    if (activePage === "Reports") return <ReportsPage />;
    if (activePage === "Settings") return <SettingsPage />;

    return <TicketsPage />;
  }

  return (
    <div className="app">
      <Sidebar activePage={activePage} onChangePage={setActivePage} />

      <main className="main-content">{renderPage()}</main>
    </div>
  );
}