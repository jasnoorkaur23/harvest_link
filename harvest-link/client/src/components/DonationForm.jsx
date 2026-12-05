import { useState } from "react";
import { useNotifications } from "../context/NotificationContext.jsx";
import api from "../api/api.js";

const EMPTY = {
  donorName: "", foodType: "", quantity: "", unit: "servings",
  expiryDate: "", pickupLocation: "", pickupTime: ""
};

export default function DonationForm({ onAdded }) {
  const { addNotification, showToast } = useNotifications();
  const [form, setForm] = useState(EMPTY);
  const [image, setImage] = useState(null);
  const [fileKey, setFileKey] = useState(0); // changing the key clears the file input
  const [error, setError] = useState("");
  const today = new Date().toISOString().split("T")[0];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // quick checks in the browser (the server checks again)
  function validate() {
    if (!form.donorName.trim() || !form.foodType.trim() || !form.pickupLocation.trim() || !form.expiryDate) {
      return "Please fill in every required field.";
    }
    if (Number(form.quantity) <= 0) return "Quantity must be a positive number.";
    if (form.expiryDate < today) return "Expiry date can't be in the past.";
    if (image && image.size > 2 * 1024 * 1024) return "Photo must be smaller than 2 MB.";
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const problem = validate();
    setError(problem);
    if (problem) return;

    // FormData because we are sending a file as well as text fields
    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value.trim()));
    if (image) data.append("image", image);

    try {
      await api.post("/donations", data);
      addNotification(`New donation listed: ${form.quantity} ${form.unit} of ${form.foodType} from ${form.donorName}.`);
      showToast("Donation added");
      setForm(EMPTY);
      setImage(null);
      setFileKey(fileKey + 1);
      onAdded();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label>Your name / restaurant *
        <input type="text" name="donorName" value={form.donorName} onChange={handleChange} placeholder="e.g. Sunrise Bakery" />
      </label>
      <label>Food item *
        <input type="text" name="foodType" value={form.foodType} onChange={handleChange} placeholder="e.g. Sourdough loaves" />
      </label>
      <div className="field-pair">
        <label>Quantity *
          <input type="number" name="quantity" min="1" value={form.quantity} onChange={handleChange} placeholder="12" />
        </label>
        <label>Unit
          <select name="unit" value={form.unit} onChange={handleChange}>
            <option>servings</option>
            <option>kg</option>
            <option>boxes</option>
            <option>loaves</option>
            <option>packets</option>
          </select>
        </label>
      </div>
      <label>Expiry / use-by date *
        <input type="date" name="expiryDate" min={today} value={form.expiryDate} onChange={handleChange} />
      </label>
      <label>Pickup location (city / area) *
        <input type="text" name="pickupLocation" value={form.pickupLocation} onChange={handleChange} placeholder="e.g. Sector 14, Rajpura" />
      </label>
      <label>Preferred pickup time
        <input type="time" name="pickupTime" value={form.pickupTime} onChange={handleChange} />
      </label>
      <label>Photo of the food (optional, max 2 MB)
        <input key={fileKey} type="file" accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={(e) => setImage(e.target.files[0] || null)} />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn primary">Add donation</button>
    </form>
  );
}
