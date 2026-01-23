type Props = {
  label: string;
  value: number;
};

export default function ChartPanel({ label, value }: Props) {
  return (
    <div className="chart">
      <p>{label}</p>
      <div className="bar">
        <div className="fill" style={{ width: `${value * 100}%` }} />
      </div>
    </div>
  );
}
