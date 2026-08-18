import { useState } from "react";

export default function ApplicationForm({ onSubmit }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!company.trim() || !role.trim()) {
      setError("Company and role are required");
      return;
    }

    setLoading(true);
    try {
      await onSubmit({ company, role, status });
      setCompany("");
      setRole("");
      setStatus("Applied");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="company">Company</label>
      <input id="company" name="company" value={company} onChange={(e) => setCompany(e.target.value)} />

      <label htmlFor="role">Role</label>
      <input id="role" name="role" value={role} onChange={(e) => setRole(e.target.value)} />

      <label htmlFor="status">Status</label>
      <select id="status" name="status" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Offer</option>
        <option>Rejected</option>
      </select>

      {error && <p role="alert">{error}</p>}

      <button type="submit" disabled={loading}>
        {loading ? "Saving..." : "Add Application"}
      </button>
    </form>
  );
}
