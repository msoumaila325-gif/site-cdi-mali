import { motion } from 'motion/react';
/* Dessins du site : l'arbre du logo et les icônes. */

const VERT = '#13930a';
const JAUNE = '#f0dc14';

function feuille(s) {
  return `M0 ${-s}C${s * 0.72} ${-s * 0.45} ${s * 0.55} ${s * 0.62} 0 ${s}C${-s * 0.55} ${s * 0.62} ${-s * 0.72} ${-s * 0.45} 0 ${-s}Z`;
}

const FEUILLES = [
  /* x, y, angle, couleur, taille */
  [132, 40, -12, VERT, 26], [268, 40, 12, VERT, 26],
  [150, 104, -8, JAUNE, 28], [252, 104, 8, JAUNE, 28],
  [96, 132, -40, VERT, 15], [306, 132, 40, VERT, 15],
  [64, 172, -62, VERT, 18], [338, 172, 62, VERT, 18],
  [112, 170, -30, JAUNE, 16], [290, 170, 30, JAUNE, 16],
  [176, 160, -6, JAUNE, 10], [226, 160, 6, JAUNE, 10],
  [80, 222, -78, JAUNE, 18], [322, 222, 78, JAUNE, 18],
  [30, 230, -92, VERT, 18], [372, 230, 92, VERT, 18],
  [44, 282, -104, VERT, 17], [358, 282, 104, VERT, 17],
  [92, 288, -112, JAUNE, 16], [310, 288, 112, JAUNE, 16],
  [190, 120, -4, VERT, 9], [214, 120, 4, VERT, 9]
];

const BRANCHES = [
  ['M200 470 L200 300', 46], ['M200 318 Q150 290 108 270 L70 264', 15], ['M200 318 Q250 290 292 270 L330 264', 15],
  ['M200 300 Q186 230 166 150', 14], ['M200 300 Q214 230 236 150', 14],
  ['M146 292 Q130 240 116 196', 8], ['M254 292 Q270 240 284 196', 8],
  ['M182 252 Q176 214 170 196', 5], ['M218 252 Q224 214 230 196', 5]
];

/** Grand arbre inspiré du logo. animee=true : les feuilles poussent une à une. */
export function Arbre({ animee = true, decoratif = false, className = 'arbre', id = 'tronc', style }) {
  /* motion.svg : permet d'animer l'arbre (effet de profondeur au défilement) */
  return (
    <motion.svg className={className} style={style} viewBox="0 0 400 480" role={decoratif ? undefined : 'img'}
      aria-hidden={decoratif || undefined}
      aria-label={decoratif ? undefined : 'Arbre du Commissariat au Développement Institutionnel'}>
      <defs>
        <linearGradient id={`degrade-${id}`} gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2="430">
          <stop offset="0" stopColor="#e01422" />
          <stop offset=".55" stopColor="#7a0b13" />
          <stop offset="1" stopColor="#0b0b0b" />
        </linearGradient>
      </defs>
      {!decoratif && <circle cx="200" cy="210" r="196" fill="rgba(255,255,255,.06)" />}
      <g className={animee ? 'tronc' : undefined}>
        {BRANCHES.map(([d, l]) => (
          <path key={d} d={d} stroke={`url(#degrade-${id})`} strokeWidth={l} strokeLinecap="round" fill="none" />
        ))}
      </g>
      {FEUILLES.map(([x, y, a, c, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
          <path className={animee ? 'feuille' : undefined} style={animee ? { '--i': i } : undefined} fill={c} d={feuille(s)} />
        </g>
      ))}
    </motion.svg>
  );
}

/** Petit bouquet de feuilles : remplace une photo manquante. */
export function Bouquet() {
  return (
    <div className="visuel-vide">
      <svg viewBox="0 0 120 100" aria-hidden="true">
        <g transform="translate(40 52) rotate(-28)"><path fill={VERT} d={feuille(30)} /></g>
        <g transform="translate(80 52) rotate(28)"><path fill={JAUNE} d={feuille(30)} /></g>
        <g transform="translate(60 40)"><path fill={VERT} opacity=".75" d={feuille(22)} /></g>
      </svg>
    </div>
  );
}

export function Visuel({ image, alt = '' }) {
  return image ? <img src={image} alt={alt} loading="lazy" /> : <Bouquet />;
}


export function IconeDoc() {
  return (
    <svg className="ico-doc" viewBox="0 0 32 38" aria-hidden="true">
      <path d="M3 1h18l8 8v26a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2z" fill="#fff" stroke="#9fb3bc" />
      <path d="M21 1v8h8" fill="none" stroke="#9fb3bc" />
      <rect x="4" y="22" width="20" height="10" rx="2" fill="#c8101e" />
      <text x="14" y="29.5" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fff" fontFamily="Arial">PDF</text>
    </svg>
  );
}

export const Icone = {
  loupe: () => (
    <svg className="loupe" viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 14h-.8l-.3-.3A6.5 6.5 0 1 0 9.5 16a6.5 6.5 0 0 0 4.2-1.6l.3.3v.8l5 5 1.5-1.5-5-5zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14z" /></svg>
  ),
  fleche: () => (
    <svg className="fleche" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
  ),
  textes: () => (
    <svg viewBox="0 0 34 34" fill="none" stroke="#015b7d" strokeWidth="1.8" aria-hidden="true"><path d="M8 4h13l6 6v20H8z" /><path d="M21 4v6h6M12 16h11M12 21h11M12 26h7" /><circle cx="27" cy="27" r="5" fill="#13930a" stroke="none" /></svg>
  ),
  agenda: () => (
    <svg viewBox="0 0 34 34" fill="none" stroke="#015b7d" strokeWidth="1.8" aria-hidden="true"><rect x="4" y="7" width="26" height="23" rx="2" /><path d="M4 13h26M11 4v6M23 4v6" /><rect x="9" y="17" width="6" height="5" fill="#f0dc14" stroke="none" /></svg>
  ),
  mission: () => (
    <svg viewBox="0 0 34 34" fill="none" stroke="#015b7d" strokeWidth="1.8" aria-hidden="true"><circle cx="17" cy="17" r="12" /><circle cx="17" cy="17" r="6" /><circle cx="17" cy="17" r="2" fill="#c8101e" stroke="none" /></svg>
  ),
  contact: () => (
    <svg viewBox="0 0 34 34" fill="none" stroke="#015b7d" strokeWidth="1.8" aria-hidden="true"><rect x="4" y="8" width="26" height="19" rx="2" /><path d="M4 10l13 9 13-9" /><circle cx="28" cy="9" r="4" fill="#13930a" stroke="none" /></svg>
  ),
  facebook: () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><path fill="currentColor" d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.6V14h2.8v8h3.1z" /></svg>
  )
};

/* ---------- Drapeaux (journaux officiels étrangers) ----------
   Dessins simplifiés, en SVG, pour rester nets à toutes les tailles. */
const etoile = (cx, cy, r, ri = r * 0.382) => Array.from({ length: 10 }, (_, k) => {
  const a = (Math.PI / 5) * k - Math.PI / 2;
  const rr = k % 2 === 0 ? r : ri;
  return `${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`;
}).join(' ');

/* étoile à cinq branches tracée d'un seul trait (drapeau du Maroc) */
const pentagramme = (cx, cy, r) => [0, 2, 4, 1, 3].map((k) => {
  const a = (2 * Math.PI / 5) * k - Math.PI / 2;
  return `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`;
}).join(' ');

const DRAPEAUX = {
  DZ: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="15" height="20" fill="#006233" />
      <circle cx="15" cy="10" r="5" fill="#d21034" />
      <circle cx="16.3" cy="10" r="4" fill="#fff" />
      <polygon points={etoile(17.6, 10, 2.2)} fill="#d21034" />
    </>
  ),
  CG: (
    <>
      <rect width="30" height="20" fill="#fbde4a" />
      <polygon points="0,0 20,0 0,20" fill="#009543" />
      <polygon points="30,0 30,20 10,20" fill="#dc241f" />
    </>
  ),
  MA: (
    <>
      <rect width="30" height="20" fill="#c1272d" />
      <polygon points={pentagramme(15, 10.6, 5.4)} fill="none" stroke="#006233" strokeWidth="0.9" strokeLinejoin="round" />
    </>
  ),
  SN: (
    <>
      <rect width="10" height="20" fill="#00853f" />
      <rect x="10" width="10" height="20" fill="#fdef42" />
      <rect x="20" width="10" height="20" fill="#e31b23" />
      <polygon points={etoile(15, 10.3, 3.4)} fill="#00853f" />
    </>
  )
};

export function Drapeau({ code, className = 'drapeau-pays' }) {
  const dessin = DRAPEAUX[code];
  if (!dessin) { return null; }
  return <svg className={className} viewBox="0 0 30 20" aria-hidden="true" preserveAspectRatio="xMidYMid slice">{dessin}</svg>;
}
