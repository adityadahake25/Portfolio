// Shared section header so every section lines up on the same grid.
export default function Heading({ label, title, accent, note }) {
  return (
    <div className="heading">
      <p className="eyebrow">{label}</p>
      <div className="heading-row">
        <h2>{title} <span className="accent">{accent}</span></h2>
        {note && <p className="note">{note}</p>}
      </div>
    </div>
  );
}
