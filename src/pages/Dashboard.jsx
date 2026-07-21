import useAuth from "../hooks/useAuth";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Hello {user.name}, this is your protected dashboard page.</p>
    </div>
  );
}

export default Dashboard;
