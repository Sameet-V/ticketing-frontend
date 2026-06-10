export default function Badge({ label, type = "" }) {
  const className = ["badge", type].filter(Boolean).join(" ");

  return <span className={className}>{label}</span>;
}
