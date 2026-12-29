import React from 'react';

// Static ikigai diagram for articles: four overlapping circles on a beige card, same drawing as the
// animated one on the /purposebased/get page. Works on both the dark and the light article pages.
const CIRCLES = [
  { cx: 200, cy: 132, fill: 'rgba(196,168,90,.34)', tx: 200, ty: 70, lines: ['What you love'] },
  { cx: 128, cy: 206, fill: 'rgba(184,92,42,.24)', tx: 74, ty: 196, lines: ['What you’re', 'good at'] },
  { cx: 272, cy: 206, fill: 'rgba(78,146,128,.28)', tx: 326, ty: 196, lines: ['What the', 'world needs'] },
  { cx: 200, cy: 280, fill: 'rgba(40,70,120,.2)', tx: 200, ty: 342, lines: ['What you can be', 'rewarded for'] },
];

const IkigaiDiagram: React.FC<{ alt: string }> = ({ alt }) => (
  <svg viewBox="0 0 400 412" role="img" aria-label={alt} style={{ display: 'block', width: '100%', maxWidth: 440, height: 'auto', margin: '0 auto', background: '#F6EFE0', borderRadius: 20, padding: 8 }}>
    <defs>
      <radialGradient id="ikg-glow">
        <stop offset="0" stopColor="#FFF1BE" />
        <stop offset=".5" stopColor="#F3CF78" stopOpacity=".75" />
        <stop offset="1" stopColor="#F3CF78" stopOpacity="0" />
      </radialGradient>
    </defs>
    {CIRCLES.map((c) => (
      <circle key={c.cx + '-' + c.cy} cx={c.cx} cy={c.cy} r="100" fill={c.fill} stroke="#0A1628" strokeWidth="1.1" style={{ mixBlendMode: 'multiply' }} />
    ))}
    {CIRCLES.map((c) => (
      <text key={'t' + c.cx + c.cy} x={c.tx} y={c.ty - (c.lines.length - 1) * 9} textAnchor="middle" fontFamily="'Cormorant Garamond','Cormorant',Georgia,serif" fontSize="18" fontWeight="600" fill="#0A1628">
        {c.lines.map((l, k) => <tspan key={l} x={c.tx} dy={k ? 19 : 0}>{l}</tspan>)}
      </text>
    ))}
    <circle cx="200" cy="206" r="58" fill="url(#ikg-glow)" />
    <text x="200" y="213" textAnchor="middle" fontFamily="'Cormorant Garamond','Cormorant',Georgia,serif" fontStyle="italic" fontSize="26" fontWeight="700" fill="#0A1628">Ikigai</text>
  </svg>
);

export default IkigaiDiagram;
