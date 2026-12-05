export default function Brand({ className = "" }) {
  return (
    <div className={"brand " + className}>
      <span className="brand-mark">🌿</span>
      <div>
        <h1>Harvest Link</h1>
        <p className="tagline">Rescue food. Feed people. Waste nothing.</p>
      </div>
    </div>
  );
}
