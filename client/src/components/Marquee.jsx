import { skills } from '../data/portfolio';

const items = [...new Set(skills.flatMap((group) => group.items))];

// Endless moving strip of the tech stack. The list is doubled so the loop has no gap.
export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy || undefined}>
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
