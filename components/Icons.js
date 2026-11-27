export const WaIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.5 20.5l1.3-4.2A8.500 8.500 0 1 1 8 19.400z" />
    <path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z" fill="currentColor" stroke="none" />
  </svg>
);
export const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6" /></svg>
);
export const LeafIcon = ({ size = 34, color = "#6f8a2a" }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
    <path d="M5 26C5 14 13 6 27 5c0 13-8 21-20 21z" fill={color} />
    <path d="M8 24C12 18 17 13 23 9" stroke="#fff" strokeOpacity=".6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>
);
const st = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" };
export const BeanIcon = () => (<svg width="40" height="40" viewBox="0 0 32 32" {...st}><ellipse cx="16" cy="16" rx="8" ry="12" transform="rotate(35 16 16)" fill="currentColor" fillOpacity=".25" /><ellipse cx="16" cy="16" rx="8" ry="12" transform="rotate(35 16 16)" /><path d="M10 9c4 3 8 9 12 14" /></svg>);
export const MedalIcon = () => (<svg width="40" height="40" viewBox="0 0 32 32" {...st}><circle cx="16" cy="13" r="8" /><path d="M16 9l1.500 3 3.300.4-2.400 2.300.6 3.300L16 16.400 13 18l.6-3.300-2.400-2.300 3.300-.4z" fill="currentColor" fillOpacity=".4" /><path d="M11 20l-3 8 8-3 8 3-3-8" /></svg>);
export const MountainIcon = () => (<svg width="44" height="40" viewBox="0 0 40 32" {...st}><path d="M2 28L14 8l7 11 5-7 12 16z" /><path d="M11 14l3 3 3-4" /></svg>);
export const CupIcon = () => (<svg width="44" height="44" viewBox="0 0 32 32" {...st}><path d="M5 14h18v5a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7z" /><path d="M23 15h2a3 3 0 0 1 0 6h-2M11 4c-1.500 2 1.500 3 0 6M16 4c-1.500 2 1.500 3 0 6M21 4c-1.500 2 1.500 3 0 6" /></svg>);
export const ShieldIcon = () => (<svg width="44" height="44" viewBox="0 0 32 32" {...st}><path d="M16 3l11 4v8c0 7-5 11-11 14C10 26 5 22 5 15V7z" /><path d="M11 16l4 4 7-8" /></svg>);
export const TruckIcon = () => (<svg width="52" height="44" viewBox="0 0 40 32" {...st}><path d="M2 8h20v15H2zM22 13h8l6 6v4H22z" /><circle cx="9" cy="25" r="3" fill="#7a8a3a" /><circle cx="29" cy="25" r="3" fill="#7a8a3a" /><path d="M0 12h-1M5 4h8" /></svg>);
export const InstaIcon = () => (<svg width="26" height="26" viewBox="0 0 24 24" {...st} strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r="1" fill="currentColor" /></svg>);
export const FbIcon = () => (<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 22v-8h3l.6-3.500H14V8.500c0-1 .5-1.800 1.900-1.800h1.800V3.600A20 20 0 0 0 15 3.400c-2.600 0-4.500 1.600-4.500 4.600v2.500H7.500V14h3v8z" /></svg>);
export const YtIcon = () => (<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.600 7.200a2.500 2.500 0 0 0-1.800-1.800C18.200 5 12 5 12 5s-6.200 0-7.800.4A2.500 2.500 0 0 0 2.400 7.200C2 8.800 2 12 2 12s0 3.200.4 4.800a2.500 2.500 0 0 0 1.800 1.800C5.800 19 12 19 12 19s6.200 0 7.800-.4a2.500 2.500 0 0 0 1.800-1.800c.4-1.600.4-4.800.4-4.800s0-3.200-.4-4.800zM10 15V9l5.200 3z" /></svg>);
