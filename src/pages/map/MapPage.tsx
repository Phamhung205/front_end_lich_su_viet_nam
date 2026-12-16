import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, Landmark, MapPin, X } from 'lucide-react';
import PageHero from '../../components/common/PageHero';
import VietnamMap from '../../components/common/VietnamMap';

const sites = [
  { name: 'Văn Miếu – Quốc Tử Giám', region: 'Hà Nội', year: '1070', desc: 'Trường đại học đầu tiên của Việt Nam, nơi khắc 82 tấm bia tiến sĩ.', x: 205, y: 105 },
  { name: 'Hoàng thành Thăng Long', region: 'Hà Nội', year: '1010', desc: 'Kinh đô ngàn năm văn hiến, di sản thế giới UNESCO.', x: 212, y: 112 },
  { name: 'Cố đô Huế', region: 'Thừa Thiên Huế', year: '1802', desc: 'Kinh thành triều Nguyễn, quần thể di tích UNESCO.', x: 240, y: 205 },
  { name: 'Bạch Đằng — trận thủy chiến', region: 'Hải Phòng', year: '938 / 1288', desc: 'Hai trận thủy chiến chốt hạ Bắc thuộc và quân Nguyên.', x: 190, y: 95 },
  { name: 'Điện Biên Phủ', region: 'Điện Biên', year: '1954', desc: 'Chiến thắng chấn động địa cầu kết thúc chiến tranh Đông Dương.', x: 120, y: 150 },
  { name: 'Địa đạo Củ Chi', region: 'TP.HCM', year: '1948', desc: 'Hệ thống địa đạo "thành phố dưới lòng đất" huyền thoại.', x: 320, y: 310 },
  { name: 'Nhà tù Hỏa Lò', region: 'Hà Nội', year: '1896', desc: '"Nhà lao Hỏa Lò" — chứng tích lịch sử cách mạng.', x: 208, y: 108 },
  { name: 'Chùa Thầy / Bái Đính', region: 'Ninh Bình / Hà Nam', year: 'Đa dạng', desc: 'Quần thể chùa chiền, di tích tín ngưỡng lâu đời.', x: 195, y: 130 },
];

export default function MapPage() {
  const [selected, setSelected] = useState<(typeof sites)[number] | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Bản đồ lịch sử"
        title="Bản đồ tương tác di sản"
        description="Chạm vào các điểm đánh dấu để khám phá địa danh gắn với những sự kiện trọng đại trong lịch sử Việt Nam. (Bản đồ minh họa — phiên bản GIS đầy đủ đang được phát triển.)"
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          {/* Bản đồ */}
          <div className="relative overflow-hidden rounded-md border border-line bg-paper-alt p-4 sm:p-6 lg:col-span-3">
            <div className="texture-grain absolute inset-0" />
            <div className="relative">
              <VietnamMap className="h-auto w-full" />
              {/* Điểm đánh dấu tương tác */}
              {sites.map((s) => (
                <button
                  key={s.name}
                  type="button"
                  onClick={() => setSelected(s)}
                  style={{ left: `${(s.x / 400) * 100}%`, top: `${(s.y / 460) * 100}%` }}
                  className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                  aria-label={s.name}
                >
                  <span className="pointer-events-none relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-[#641E24]/40 dark:bg-[#C9A45C]/40" style={{ animationDuration: '2.4s' }} />
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-[#F5F0E6] bg-[#641E24] shadow-md transition-transform group-hover:scale-125 dark:border-[#171717] dark:bg-[#C9A45C]" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Danh sách địa danh */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold">Địa danh tiêu biểu</h2>
            <ul className="mt-5 space-y-3">
              {sites.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => setSelected(s)}
                    className={`w-full rounded-md border p-4 text-left transition-all ${
                      selected?.name === s.name
                        ? 'border-[#641E24] bg-[#641E24]/[0.06] dark:border-[#C9A45C] dark:bg-[#C9A45C]/[0.06]'
                        : 'border-line bg-paper-alt hover:border-[#C9A45C]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-inherit">{s.name}</p>
                      <span className="shrink-0 text-xs font-medium text-[#641E24] dark:text-[#C9A45C]">{s.year}</span>
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-soft">
                      <MapPin className="h-3 w-3" /> {s.region}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Modal chi tiết */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-md border border-line bg-paper-alt p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#641E24] dark:text-[#C9A45C]">{selected.region}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold">{selected.name}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Đóng"
                  className="rounded-full border border-line p-1.5 text-ink-soft hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-ink-soft">
                <CalendarDays className="h-4 w-4 text-[#641E24] dark:text-[#C9A45C]" />
                {selected.year}
              </p>
              <p className="mt-3 leading-relaxed text-ink-soft">{selected.desc}</p>
              <p className="mt-4 flex items-start gap-2 text-xs italic text-ink-soft">
                <Landmark className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Nội dung minh họa — đang được bổ sung tư liệu chi tiết.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
