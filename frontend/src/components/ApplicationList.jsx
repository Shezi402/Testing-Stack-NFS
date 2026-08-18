import { useEffect, useState } from "react";
import { getApplications } from "../services/applicationService";
import StatusBadge from "./StatusBadge";

export default function ApplicationList({ refreshKey }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");
    getApplications()
      .then((data) => setApplications(data))
      .catch(() => setError("Failed to load applications"))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (applications.length === 0) return <p>No applications yet</p>;

  return (
    <ul>
      {applications.map((app) => (
        <li key={app._id}>
          <span>{app.company}</span> — <span>{app.role}</span> <StatusBadge status={app.status} />
        </li>
      ))}
    </ul>
  );
}
