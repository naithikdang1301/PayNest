// Chhota progress bar. percent 0-100+; 80% se upar orange, 100% se upar red.
export default function Bar({ percent }) {
  const safe = Math.max(0, Math.min(100, percent));
  const color = percent >= 100 ? "#ff4757" : percent >= 80 ? "#ffa502" : "#f5b700";
  return (
    <div className="bar">
      <span style={{ width: safe + "%", background: color }} />
    </div>
  );
}
