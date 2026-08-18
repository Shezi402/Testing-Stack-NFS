import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApplicationForm from "../components/ApplicationForm";
import ApplicationList from "../components/ApplicationList";
import { createApplication } from "../services/applicationService";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const [refreshKey, setRefreshKey] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleCreate = async (data) => {
    await createApplication(data);
    setRefreshKey((k) => k + 1);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div>
      <h1>Welcome{user ? `, ${user.name}` : ""}</h1>
      <button onClick={handleLogout}>Log Out</button>
      <ApplicationForm onSubmit={handleCreate} />
      <ApplicationList refreshKey={refreshKey} />
    </div>
  );
}
