import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useNotifications } from "../context/NotificationContext.jsx";
import api from "../api/api.js";
import DonationCard from "../components/DonationCard.jsx";
import ListState from "../components/ListState.jsx";

export default function AdminPage() {
  const { addNotification, showToast } = useNotifications();
  const { refreshStats } = useOutletContext();
  const [ngos, setNgos] = useState([]);
  const [donations, setDonations] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [ngoRes, donationRes] = await Promise.all([api.get("/ngos"), api.get("/donations")]);
      setNgos(ngoRes.data);
      setDonations(donationRes.data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // run an admin action, then reload the lists and the stats
  async function runAction(action) {
    try {
      await action();
      loadData();
      refreshStats();
    } catch (err) {
      showToast(err.message);
    }
  }

  function addNgo(e) {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    runAction(async () => {
      await api.post("/ngos", { name });
      setNewName("");
      addNotification(name + " registered and awaiting verification.");
    });
  }

  function toggleVerify(id) {
    runAction(async () => {
      const res = await api.patch(`/ngos/${id}/verify`);
      addNotification(res.data.name + (res.data.verified ? " was verified." : " was unverified."));
    });
  }

  function deleteDonation(id) {
    if (!window.confirm("Delete this donation entry?")) return;
    runAction(async () => {
      await api.delete(`/donations/${id}`);
      addNotification("A donation entry was removed by admin.");
    });
  }

  return (
    <div className="panel-grid">
      <div className="card">
        <h3>NGO verification</h3>
        <div className="card-list">
          {loading && <div className="empty-state">Loading…</div>}
          {!loading && ngos.length === 0 && <div className="empty-state">No NGOs registered.</div>}
          {ngos.map((n) => (
            <div key={n._id} className="ngo-row">
              <span>{n.name}</span>
              <button className={"verify-toggle " + (n.verified ? "yes" : "no")} onClick={() => toggleVerify(n._id)}>
                {n.verified ? "Verified ✓" : "Unverified"}
              </button>
            </div>
          ))}
        </div>
        <form className="inline-form" onSubmit={addNgo}>
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Register new NGO…" required />
          <button className="btn ghost" type="submit">Add</button>
        </form>
      </div>

      <div className="card">
        <h3>Full donation log</h3>
        <div className="card-list">
          <ListState loading={loading} error={error} empty={donations.length === 0} />
          {donations.map((d) => (
            <DonationCard key={d._id} donation={d}>
              <button className="btn warn small" onClick={() => deleteDonation(d._id)}>Delete</button>
            </DonationCard>
          ))}
        </div>
      </div>
    </div>
  );
}
