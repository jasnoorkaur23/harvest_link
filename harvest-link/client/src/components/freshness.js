function daysUntil(dateStr) {
  const today = new Date(new Date().toDateString());
  const target = new Date(dateStr);
  return Math.round((target - today) / 86400000);
}

export function getFreshness(dateStr) {
  const days = daysUntil(dateStr);

  if (days < 0) return { pct: 0, color: "#B33F3F", label: "Expired" };
  if (days === 0) return { pct: 15, color: "#B33F3F", label: "Expires today" };
  if (days === 1) return { pct: 45, color: "#D9A441", label: "1 day left" };
  if (days <= 3) return { pct: 70, color: "#D9A441", label: days + " days left" };
  return { pct: 100, color: "#8FA787", label: days + " days left" };
}
