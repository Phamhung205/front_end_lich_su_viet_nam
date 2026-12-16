import type { ReactNode } from 'react';
import { VIETNAM_PATH, VIEW_H, VIEW_W, project } from '../../data/vietnamGeo';

// Vị trí đảo trong hai quần đảo được vẽ tượng trưng
const archipelagos = [
  { name: 'QĐ. Hoàng Sa', label: [112, 17.4], islands: [[111.6, 16.5], [112.3, 16.8], [112.7, 16.2], [111.8, 16], [112.2, 16.4]] },
  { name: 'QĐ. Trường Sa', label: [113.6, 11.6], islands: [[111.9, 8.6], [113.3, 9.9], [114.4, 10.4], [114.3, 11.1], [113, 8.9], [112.9, 10.7]] },
];

/** children: lớp điểm đánh dấu HTML, định vị theo % của khung bản đồ */
export default function VietnamMap({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="h-auto w-full" role="img" aria-label="Bản đồ Việt Nam, gồm quần đảo Hoàng Sa và Trường Sa">
        <path d={VIETNAM_PATH} className="fill-[#641E24] stroke-[#C9A45C] dark:fill-[#3d2a22]" strokeWidth="0.8" strokeLinejoin="round" />
        {archipelagos.map((a) => {
          const l = project(a.label[0], a.label[1]);
          return (
            <g key={a.name}>
              {a.islands.map(([lon, lat]) => {
                const p = project(lon, lat);
                return <circle key={`${lon}-${lat}`} cx={p.x} cy={p.y} r="2.5" className="fill-[#641E24] dark:fill-[#C9A45C]" />;
              })}
              <text x={l.x} y={l.y} textAnchor="middle" fontSize="13" fontWeight="600" className="fill-ink">{a.name}</text>
              <text x={l.x} y={l.y + 14} textAnchor="middle" fontSize="10" className="fill-ink-soft">(Việt Nam)</text>
            </g>
          );
        })}
        <text x={project(111, 13.6).x} y={project(111, 13.6).y} textAnchor="middle" fontSize="15" fontStyle="italic" className="fill-ink-soft">Biển Đông</text>
      </svg>
      {children}
    </div>
  );
}

export const pinPosition = (lon: number, lat: number) => {
  const p = project(lon, lat);
  return { left: `${(p.x / VIEW_W) * 100}%`, top: `${(p.y / VIEW_H) * 100}%` };
};