const NAV_ITEMS = [
  "Dashboard",
  "Tickets",
  "Queues",
  "Users",
  "Reports",
  "My Profile",
  "Settings",
];

export default function Sidebar({ activePage, onChangePage }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">Kylas Support</h2>

      <nav className="nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item;

          return (
            <button
              type="button"
              key={item}
              className={isActive ? "active" : ""}
              onClick={() => onChangePage(item)}
              aria-current={isActive ? "page" : undefined}
            >
              {item}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
