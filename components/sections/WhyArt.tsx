/**
 * Original illustrations for Why Choose Haxzen.
 * They stand in for the photographs in the screenshots: the circuit panel,
 * and the four small remediation pictures. They are not copies of those photos.
 */

export function PanelArt() {
  return (
    <svg viewBox="0 0 840 560" className="h-auto w-full" aria-hidden>
      <defs>
        <linearGradient id="why-metal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b7c0c8" />
          <stop offset="1" stopColor="#7d8791" />
        </linearGradient>
        <pattern id="why-carbon" width="7" height="7" patternUnits="userSpaceOnUse">
          <path d="M0 7L7 0" stroke="#1c2833" strokeWidth="1" />
        </pattern>
        <radialGradient id="why-glow" cx="0.46" cy="0.58" r="0.22">
          <stop stopColor="#9af8ff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#9af8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="840" height="560" fill="url(#why-metal)" />
      <rect x="36" y="28" width="768" height="504" rx="22" fill="#101820" />
      <rect x="36" y="28" width="768" height="504" rx="22" fill="url(#why-carbon)" />
      <g fill="none" stroke="#35e7f6" strokeWidth="3" strokeLinecap="round">
        <path d="M80 120h120l30 30h90" />
        <path d="M90 180h70l24-24h80" />
        <path d="M100 250h90l26 26h50" />
        <path d="M110 340h60l18-18h40" />
        <path d="M120 420h140l24 24h70" />
        <path d="M520 110h80l22 22h70" />
        <path d="M560 180h90" />
        <path d="M250 160h50l16 16" />
        <path d="M620 300h80l20-24h40" />
        <path d="M540 400h70l18 18h50" />
      </g>
      <g fill="#35e7f6">
        <circle cx="80" cy="120" r="5" />
        <circle cx="320" cy="150" r="5" />
        <circle cx="90" cy="180" r="4" />
        <circle cx="264" cy="156" r="4" />
        <circle cx="100" cy="250" r="5" />
        <circle cx="266" cy="276" r="5" />
        <circle cx="110" cy="340" r="4" />
        <circle cx="228" cy="322" r="4" />
        <circle cx="120" cy="420" r="5" />
        <circle cx="354" cy="444" r="5" />
        <circle cx="520" cy="110" r="5" />
        <circle cx="692" cy="132" r="5" />
        <circle cx="560" cy="180" r="4" />
        <circle cx="650" cy="180" r="4" />
        <circle cx="250" cy="160" r="4" />
        <circle cx="316" cy="176" r="4" />
        <circle cx="620" cy="300" r="4" />
        <circle cx="760" cy="276" r="4" />
        <circle cx="540" cy="400" r="4" />
        <circle cx="678" cy="418" r="4" />
      </g>
      <circle cx="430" cy="290" r="110" fill="url(#why-glow)" />
      <circle cx="430" cy="290" r="54" fill="none" stroke="#35e7f6" strokeWidth="2" opacity="0.7" />
      <circle cx="430" cy="290" r="36" fill="#07161c" stroke="#bffbff" strokeWidth="7" />
      <circle cx="430" cy="290" r="12" fill="#f3fdff" />
      <g fill="none" stroke="#35e7f6" strokeWidth="3" strokeLinecap="round">
        <path d="M466 290h70l22 22h80" />
        <path d="M466 270h40" />
        <path d="M394 326l-20 24h-70" />
        <path d="M430 254v-36" />
      </g>
      <g fill="#35e7f6">
        <circle cx="638" cy="312" r="5" />
        <circle cx="506" cy="270" r="4" />
        <circle cx="304" cy="350" r="5" />
        <circle cx="430" cy="218" r="4" />
      </g>
    </svg>
  );
}

export function StackArt() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
      <rect width="96" height="96" rx="16" fill="#10161c" />
      <g fill="#12343c" stroke="#3df0ff" strokeWidth="1.5">
        <rect x="30" y="22" width="36" height="16" rx="3" />
        <rect x="30" y="40" width="36" height="16" rx="3" />
        <rect x="30" y="58" width="36" height="16" rx="3" />
      </g>
      <g fill="#7af6ff">
        <circle cx="38" cy="30" r="2" />
        <circle cx="38" cy="48" r="2" />
        <circle cx="38" cy="66" r="2" />
      </g>
    </svg>
  );
}

export function StreamArt() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
      <rect width="96" height="96" rx="16" fill="#10161c" />
      <g fill="none" stroke="#3df0ff" strokeWidth="2" strokeLinecap="round">
        <path d="M24 68c16-8 22-20 28-28" />
        <path d="M34 74c14-10 24-22 34-36" />
        <path d="M46 76c12-12 20-24 26-40" />
      </g>
      <g fill="#7af6ff">
        <circle cx="28" cy="64" r="2.5" />
        <circle cx="50" cy="42" r="2.5" />
        <circle cx="66" cy="28" r="2.5" />
        <circle cx="40" cy="58" r="2" />
        <circle cx="62" cy="36" r="2" />
      </g>
    </svg>
  );
}

export function EvidenceArt() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
      <rect width="96" height="96" rx="16" fill="#10161c" />
      <rect x="28" y="40" width="34" height="26" rx="4" fill="#12343c" stroke="#3df0ff" />
      <path d="M36 52h10M36 58h16" stroke="#7af6ff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="58" cy="40" r="14" fill="none" stroke="#7af6ff" strokeWidth="3" />
      <path d="M68 50l10 10" stroke="#7af6ff" strokeWidth="3" strokeLinecap="round" />
      <path d="M52 40l4 4 8-8" fill="none" stroke="#d8fbff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ShieldArt() {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
      <rect width="96" height="96" rx="16" fill="#10161c" />
      <path
        d="M48 20l22 8v18c0 16-10 26-22 32-12-6-22-16-22-32V28z"
        fill="#12343c"
        stroke="#3df0ff"
        strokeWidth="2"
      />
      <path
        d="M40 48a12 12 0 1 1 4 8"
        fill="none"
        stroke="#7af6ff"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M40 44v8h8" fill="none" stroke="#7af6ff" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
