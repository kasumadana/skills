export function Card({ onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <h3>Non-semantic button</h3>
    </div>
  );
}
