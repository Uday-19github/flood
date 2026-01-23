interface Props {
  probability: number;
}

export default function AlertPopup({ probability }: Props) {
  if (probability < 0.7) return null;

  return (
    <div className="alert-popup">
      ⚠️ <b>HIGH RISK ALERT</b>  
      <br />
      Immediate attention required in this area!
    </div>
  );
}
