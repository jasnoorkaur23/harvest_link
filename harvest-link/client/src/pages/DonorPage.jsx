import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/api.js";
import DonationForm from "../components/DonationForm.jsx";
import DonationCard from "../components/DonationCard.jsx";
import ListState from "../components/ListState.jsx";

export default function DonorPage() {
  const { user } = useAuth();
  const { refreshStats } = useOutletContext();
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDonations() {
    try {
      // admins see everyone's listings, donors only their own
      const res = await api.get(user.role === "admin" ? "/donations" : "/donations?mine=true");
      setDonations(res.data);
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

  function handleAdded() {
    loadDonations();
    refreshStats();
  }

  return (
    <div className="panel-grid">
      <div className="card">
        <h3>List a donation</h3>
        <p className="hint">Fields marked * are required. Expiry can't be in the past.</p>
        <DonationForm onAdded={handleAdded} />
      </div>

      <div className="card">
        <h3>Your listings</h3>
        <div className="card-list">
          <ListState loading={loading} error={error} empty={donations.length === 0} />
          {donations.map((d) => <DonationCard key={d._id} donation={d} />)}
        </div>
      </div>
    </div>
  );
}
