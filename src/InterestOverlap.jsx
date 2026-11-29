import { useState } from 'react';
import { ShieldCheck, Globe2, Lightbulb, Clapperboard } from 'lucide-react';
import { overlapOffset } from './overlap.js';

// Adapted from react-overlap by Kristofer Lund (MIT); see THIRD_PARTY_NOTICES.md.
const icons = [ShieldCheck, Globe2, Lightbulb, Clapperboard];
export default function InterestOverlap() {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const open = hovered || expanded;
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return <div className="interest-overlap-wrap">
    <p>Areas of interest</p>
    <button type="button" className="interest-overlap" aria-label="Expand or collapse interest icons" aria-pressed={expanded} onClick={() => setExpanded(value => !value)} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocus={() => setHovered(true)} onBlur={() => setHovered(false)}>
      {icons.map((Icon, index) => <span className="interest-overlap-icon" key={index} style={{ transform: `translate(${overlapOffset(index, open)}px, ${open && !reducedMotion ? (index % 2 === 0 ? -3 : 3) : 0}px)` }}><Icon size={21} aria-hidden="true" /></span>)}
    </button>
    <small>Technology · Digital transformation · Entrepreneur · Creative media</small>
  </div>;
}
