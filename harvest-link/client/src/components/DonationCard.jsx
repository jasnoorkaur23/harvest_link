import { getFreshness } from "./freshness.js";

// reused on every page; the buttons are passed in as children
export default function DonationCard({ donation, children }) {
  const d = donation;
  const fresh = getFreshness(d.expiryDate);

  return (
    <div className="donation-card">
      <div className="dc-top">
        <div>
          <div className="dc-food">{d.foodType}</div>
          <div className="dc-meta">{d.quantity} {d.unit} · from {d.donorName}</div>
          <div className="dc-meta">📍 {d.pickupLocation}{d.pickupTime && " · ⏰ " + d.pickupTime}</div>
        </div>
        <span className={"status-pill status-" + d.status.replace(" ", "-")}>{d.status}</span>
      </div>

      {d.image && <img className="dc-image" src={d.image} alt={"Photo of " + d.foodType} />}

      <div className="freshness">
        <div className="freshness-track">
          <div className="freshness-fill" style={{ width: fresh.pct + "%", background: fresh.color }}></div>
        </div>
        <div className="freshness-label">
          <span>{fresh.label}</span>
          <span>use by {d.expiryDate}</span>
        </div>
      </div>

      {d.claimedBy && (
        <p className="dc-meta">
          Claimed by <strong>{d.claimedBy}</strong> · code <span className="pickup-code">{d.pickupCode}</span>
        </p>
      )}

      <div className="dc-actions">{children}</div>
    </div>
  );
}
