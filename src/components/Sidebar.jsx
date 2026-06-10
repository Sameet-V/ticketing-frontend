const navItems = [
  "Dashboard",
  "Tickets",
  "Queues",
  "Users",
  "Reports",
  "Settings",
];

export default function Sidebar({ activePage, onChangePage }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">Kylas Support</h2>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item}
            className={activePage === item ? "active" : ""}
            onClick={() => onChangePage(item)}
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}