import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useNotifications } from "../context/NotificationContext.jsx";
import api from "../api/api.js";
import DonationCard from "../components/DonationCard.jsx";
import ListState from "../components/ListState.jsx";

export default function VolunteerPage() {
  const { addNotification, showToast } = useNotifications();
  const { refreshStats } = useOutletContext();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDonations() {
    try {
      const res = await api.get("/donations");
      setDonations(res.data.filter((d) => d.status === "Claimed" || d.status === "Picked Up"));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDonations();
  }, []);

  async function changeStatus(id, action, toastText) {
    try {
      const res = await api.patch(`/donations/${id}/${action}`);
      addNotification(`${res.data.foodType} is now "${res.data.status}".`);
      showToast(toastText);
    } catch (err) {
      showToast(err.message);
    }
    loadDonations();
    refreshStats();
  }

  return (
    <>
      <h3>Pickups in progress</h3>
      <p className="hint">Claimed donations appear here. Mark them picked up, then delivered.</p>

      <div className="card-list grid">
        <ListState loading={loading} error={error} empty={donations.length === 0} />
        {donations.map((d) => (
          <DonationCard key={d._id} donation={d}>
            {d.status === "Claimed" ? (
              <button className="btn primary small" onClick={() => changeStatus(d._id, "pickup", "Marked picked up")}>
                Mark picked up
              </button>
            ) : (
              <button className="btn primary small" onClick={() => changeStatus(d._id, "deliver", "Marked delivered")}>
                Mark delivered
              </button>
            )}
          </DonationCard>
        ))}
      </div>
    </>
  );
}
