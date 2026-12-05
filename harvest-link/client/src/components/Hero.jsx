import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import api from "../api/api.js";

const FALLBACK_QUOTE = "“The smallest act of kindness is worth more than the grandest intention.”";

export default function Hero({ version }) {
  const [stats, setStats] = useState({ totalUnits: 0, activeCount: 0, verifiedNgos: 0 });
  const [quote, setQuote] = useState("Loading today's word from the field…");
  const { pathname } = useLocation();

  // empty dependency array: fetch the quote only once
  useEffect(() => {
    axios.get("https://api.quotable.io/random?tags=inspirational", { timeout: 5000 })
      .then((res) => setQuote("“" + res.data.content + "” — " + res.data.author))
      .catch(() => setQuote(FALLBACK_QUOTE));
  }, []);

  // reload the stats when the page changes or some data changes
  useEffect(() => {
    api.get("/stats")
      .then((res) => setStats(res.data))
      .catch((err) => console.log(err.message));
  }, [pathname, version]);

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">React · Node · Express · MongoDB</p>
        <h2>Every crate saved is a meal that made it.</h2>
        <p className="quote">{quote}</p>
      </div>
      <div className="stat-row">
        <Stat value={stats.totalUnits} label="units rescued" />
        <Stat value={stats.activeCount} label="active listings" />
        <Stat value={stats.verifiedNgos} label="verified NGOs" />
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div className="stat">
      <span className="stat-num">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  );
}
