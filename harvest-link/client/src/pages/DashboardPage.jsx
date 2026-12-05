import { useEffect, useState } from "react";
import api from "../api/api.js";
import DonationCard from "../components/DonationCard.jsx";
import ListState from "../components/ListState.jsx";

const STATUSES = ["Available", "Claimed", "Picked Up", "Delivered"];

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/stats")
      .then((res) => setStats(res.data))
      .catch((err) => setError(err.message));
  }, []);

  if (!stats) return <ListState loading={!error} error={error} />;

  return (
    <>
      <h3>Analytics dashboard</h3>
      <div className="dash-grid">
        <div className="card">
          <h4>Status breakdown</h4>
          <div className="bar-list">
            {STATUSES.map((status) => {
              const count = stats.counts[status] || 0;
              const pct = stats.totalDonations === 0 ? 0 : Math.round((count / stats.totalDonations) * 100);
              return (
                <div key={status} className="bar-row">
                  <div className="bar-label"><span>{status}</span><span>{count}</span></div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: pct + "%" }}></div></div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card">
          <h4>Top 3 donors by units rescued</h4>
          <ol className="top-list">
            {stats.topDonors.length === 0 && <li>No donations yet.</li>}
            {stats.topDonors.map((row) => (
              <li key={row.name}>{row.name} — <strong>{row.units}</strong> units</li>
            ))}
          </ol>
        </div>

        <div className="card">
          <h4>Expiry watch</h4>
          <p className="hint">Listings expiring within 24 hours.</p>
          <div className="card-list">
            <ListState empty={stats.expiringSoon.length === 0} />
            {stats.expiringSoon.map((d) => <DonationCard key={d._id} donation={d} />)}
          </div>
        </div>
      </div>
    </>
  );
}
