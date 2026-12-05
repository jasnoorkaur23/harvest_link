import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotifications } from "../context/NotificationContext.jsx";
import api from "../api/api.js";
import DonationCard from "../components/DonationCard.jsx";
import ListState from "../components/ListState.jsx";

export default function NgoPage() {
  const { user } = useAuth();
  const { addNotification, showToast } = useNotifications();
  const { refreshStats } = useOutletContext();
  const [donations, setDonations] = useState([]);
  const [location, setLocation] = useState("");
  const [sort, setSort] = useState("expiry");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);

  // runs again whenever a filter changes
  useEffect(() => {
    let ignore = false; // ignore the reply if a newer request has started

    api.get("/donations", { params: { status: "Available", sort, location: location.trim() || undefined } })
      .then((res) => {
        if (ignore) return;
        setDonations(res.data);
        setError("");
      })
      .catch((err) => !ignore && setError(err.message))
      .finally(() => !ignore && setLoading(false));

    return () => {
      ignore = true;
    };
  }, [location, sort, reload]);

  // show whether this NGO is verified yet
  useEffect(() => {
    if (user.role !== "ngo") return;

    api.get("/ngos")
      .then((res) => {
        const mine = res.data.find((n) => n.user === user.id);
        setNote(mine && mine.verified
          ? `✓ ${mine.name} is verified — you can claim donations.`
          : "Your NGO is awaiting admin verification — you can browse but not claim yet.");
      })
      .catch((err) => setError(err.message));
  }, [user, reload]);

  async function claim(id) {
    try {
      const res = await api.patch(`/donations/${id}/claim`);
      addNotification(res.data.claimedBy + " claimed a donation.");
      showToast("Donation claimed — code " + res.data.pickupCode);
    } catch (err) {
      showToast(err.message);
    }
    setReload((v) => v + 1);
    refreshStats();
  }

  return (
    <>
      <div className="panel-head">
        <h3>Available donations</h3>
        <div className="filter-row">
          <span className="hint">{note}</span>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Filter by location…" />
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="expiry">Sort: expiry soonest</option>
            <option value="newest">Sort: newest first</option>
            <option value="quantity">Sort: quantity high→low</option>
          </select>
        </div>
      </div>

      <div className="card-list grid">
        <ListState loading={loading} error={error} empty={donations.length === 0} />
        {donations.map((d) => (
          <DonationCard key={d._id} donation={d}>
            {user.role === "ngo" && (
              <button className="btn primary small" onClick={() => claim(d._id)}>Claim</button>
            )}
          </DonationCard>
        ))}
      </div>
    </>
  );
}
