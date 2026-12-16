interface EraArtProps {
  tone?: 'hong' | 'vang' | 'xanh' | 'tim';
  label?: string;
  className?: string;
}

const tonePalettes = {
  hong: { sky1: '#7E2A30', sky2: '#3A1216', far: '#8C3A3E', mid: '#5C1E24', near: '#2A0E12', accent: '#C9A45C' },
  vang: { sky1: '#8A6A2E', sky2: '#3A2A14', far: '#A3803F', mid: '#6E5226', near: '#2E2010', accent: '#F0D9A8' },
  xanh: { sky1: '#3E5C4B', sky2: '#14201A', far: '#5C7A64', mid: '#3E5C4B', near: '#1A2A22', accent: '#C9A45C' },
  tim: { sky1: '#6E4460', sky2: '#241420', far: '#8A5A7C', mid: '#5C3450', near: '#281424', accent: '#C9A45C' },
};

export default function EraArt({ tone = 'hong', label, className = '' }: EraArtProps) {
  const p = tonePalettes[tone];
  const id = `era-${tone}`;

  return (
    <div className={`relative overflow-hidden ${className}`} role="img" aria-label={label ?? 'Minh họa lịch sử Việt Nam'}>
      <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.sky1} />
            <stop offset="100%" stopColor={p.sky2} />
          </linearGradient>
          <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={p.accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor={p.accent} stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="250" fill={`url(#${id}-sky)`} />

        {/* Mặt trời / trăng đồng */}
        <circle cx="300" cy="72" r="30" fill={p.accent} opacity="0.9" />
        <circle cx="300" cy="72" r="42" fill="none" stroke={p.accent} strokeOpacity="0.35" strokeWidth="1" />

        {/* Chim bay */}
        <path d="M96 66 q6 -6 12 0 q6 -6 12 0" stroke={p.accent} strokeOpacity="0.7" fill="none" strokeWidth="1.5" />
        <path d="M130 84 q5 -5 10 0 q5 -5 10 0" stroke={p.accent} strokeOpacity="0.5" fill="none" strokeWidth="1.2" />

        {/* Núi xa */}
        <path d="M0 150 L70 92 L120 132 L180 78 L260 140 L330 96 L400 148 L400 250 L0 250 Z" fill={p.far} opacity="0.75" />
        {/* Núi gần */}
        <path d="M0 178 L60 128 L110 160 L170 118 L240 168 L320 124 L400 172 L400 250 L0 250 Z" fill={p.mid} opacity="0.9" />

        {/* Tháp/đền silhouette giữa */}
        <g fill={p.near}>
          <rect x="186" y="168" width="28" height="30" />
          <rect x="182" y="160" width="36" height="10" />
          <path d="M178 160 L200 140 L222 160 Z" />
          <rect x="197" y="118" width="6" height="24" />
          <path d="M192 118 L200 100 L208 118 Z" />
          <rect x="196" y="96" width="8" height="6" />
        </g>

        {/* Sông nước */}
        <path d="M0 210 C80 198 160 224 240 210 C310 198 360 214 400 206 L400 250 L0 250 Z" fill={`url(#${id}-water)`} />
        <path d="M40 222 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0" stroke={p.accent} strokeOpacity="0.4" fill="none" strokeWidth="1" />
        <path d="M70 234 q30 -6 60 0 t60 0 t60 0 t60 0" stroke={p.accent} strokeOpacity="0.25" fill="none" strokeWidth="1" />
      </svg>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
        {label && (
          <span className="rounded-sm bg-black/45 px-2.5 py-1 font-display text-[11px] italic tracking-wider text-[#F5F0E6]/90 backdrop-blur-sm">
            Minh họa — {label}
          </span>
        )}
        <span className="ml-auto text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F0E6]/60">Di sản số</span>
      </div>
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9A45C]/20" />
    </div>
  );
}
