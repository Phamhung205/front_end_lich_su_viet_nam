// Bản đồ Việt Nam đơn giản hóa (minh họa — không dùng cho GIS)
export default function VietnamMap({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 460" className={className} role="img" aria-label="Bản đồ minh họa Việt Nam">
      <defs>
        <linearGradient id="map-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#641E24" />
          <stop offset="100%" stopColor="#3A0E12" />
        </linearGradient>
      </defs>
      <ellipse cx="215" cy="230" rx="160" ry="200" fill="none" stroke="#C9A45C" strokeOpacity="0.15" strokeWidth="1" strokeDasharray="3 6" />

      <path
        d="M215 30
           C230 45 235 60 240 75
           C250 90 262 100 272 110
           C285 125 295 140 300 155
           C310 170 315 185 320 200
           C328 220 335 240 342 260
           C352 285 360 310 365 335
           C370 355 368 375 360 390
           C350 400 335 402 320 398
           C300 392 285 380 270 365
           C255 350 245 335 238 320
           C230 305 225 290 220 275
           C215 260 212 245 208 230
           C200 210 190 195 180 185
           C168 172 158 160 152 148
           C145 135 140 122 138 110
           C135 95 138 80 145 68
           C155 52 175 40 195 32
           C202 29 208 28 215 30 Z"
        fill="url(#map-land)"
        stroke="#C9A45C"
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />

      <path d="M165 150 C200 165 240 175 290 185" stroke="#C9A45C" strokeOpacity="0.3" strokeWidth="1" fill="none" />
      <path d="M180 250 C230 260 280 270 330 280" stroke="#C9A45C" strokeOpacity="0.3" strokeWidth="1" fill="none" />

      <text x="185" y="135" fill="#C9A45C" fontSize="11" fontFamily="Be Vietnam Pro" opacity="0.8">BẮC BỘ</text>
      <text x="225" y="215" fill="#C9A45C" fontSize="11" fontFamily="Be Vietnam Pro" opacity="0.8">TRUNG BỘ</text>
      <text x="300" y="300" fill="#C9A45C" fontSize="11" fontFamily="Be Vietnam Pro" opacity="0.8">NAM BỘ</text>
      <text x="140" y="330" fill="#C9A45C" fontSize="9" fontFamily="Be Vietnam Pro" opacity="0.5">HOÀNG SA</text>
      <text x="352" y="80" fill="#C9A45C" fontSize="9" fontFamily="Be Vietnam Pro" opacity="0.5">TRƯỜNG SA</text>

      {[
        { x: 205, y: 105 },
        { x: 240, y: 200 },
        { x: 320, y: 300 },
        { x: 330, y: 210 },
        { x: 190, y: 160 },
      ].map((h, i) => (
        <g key={i}>
          <circle cx={h.x} cy={h.y} r="5" fill="#C9A45C" opacity="0.9" />
          <circle cx={h.x} cy={h.y} r="10" fill="none" stroke="#C9A45C" strokeOpacity="0.5" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}
