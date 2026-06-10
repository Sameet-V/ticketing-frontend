export default function UsersPage() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Users</h1>
          <p>Manage agents, supervisors, roles, availability, and workload limits.</p>
        </div>

        <button className="primary-button">Add User</button>
      </div>

      <section className="card">
        <h3>User List</h3>

        <div className="simple-list">
          <div>
            <strong>Ajay</strong>
            <p>Role: Agent | Status: Available | Queue: Account Queue</p>
          </div>

          <div>
            <strong>Rahul</strong>
            <p>Role: Senior Agent | Status: Busy | Queue: Senior Queue</p>
          </div>

          <div>
            <strong>Priya</strong>
            <p>Role: Agent | Status: Available | Queue: Technical Queue</p>
          </div>
        </div>
      </section>
    </div>
  );
}
