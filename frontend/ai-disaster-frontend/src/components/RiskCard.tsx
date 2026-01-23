type Props = {
  title: string;
  probability: number;
};

export default function RiskCard({ title, probability }: Props) {
  let color = "#22c55e";
  let label = "Low Risk";

  if (probability > 0.7) {
    color = "#ef4444";
    label = "High Risk";
  } else if (probability > 0.4) {
    color = "#facc15";
    label = "Medium Risk";
  }

  return (
    <div className="card" style={{ borderLeft: `6px solid ${color}` }}>
      <h3>{title}</h3>
      <h1>{(probability * 100).toFixed(2)}%</h1>
      <p style={{ color }}>{label}</p>
    </div>
  );
}
