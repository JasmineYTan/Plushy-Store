import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate(); //page navitaion
  const goToLogin = () => {
    navigate("/login");
  };

  return (
    <div className="admin-dashboard-container">
      <h1>Welcome Plush n' Blush Admin</h1>

      <div className="button-group-admin-dashboard">
        <button type="button" className="logout" onClick={goToLogin}>Logout</button>
      </div>
    </div>
  );
}

export default AdminDashboard;
