// loading, error and empty messages for a list
export default function ListState({ loading, error, empty }) {
  if (loading) return <div className="empty-state">Loading…</div>;
  if (error) return <p className="form-error">{error}</p>;
  if (empty) return <div className="empty-state">Nothing here yet.</div>;
  return null;
}
