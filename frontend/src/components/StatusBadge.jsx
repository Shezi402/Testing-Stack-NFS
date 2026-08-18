const COLORS = {
  Applied: "#3b82f6",
  Interview: "#f59e0b",
  Offer: "#22c55e",
  Rejected: "#ef4444",
};

export default function StatusBadge({ status }) {
  return (
    <span style={{ color: COLORS[status] || "#666" }} data-testid="status-badge">
      {status}
    </span>
  );
}
