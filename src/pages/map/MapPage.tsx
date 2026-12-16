import { useState } from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import PageHero from '../../components/common/PageHero';
import HeritageImage from '../../components/common/HeritageImage';
import { getImageByPath } from '../../data/imageLibrary';
import VietnamMap, { pinPosition } from '../../components/common/VietnamMap';

type Region = 'Bắc' | 'Trung' | 'Nam';

const places = {
  hanoi: { label: 'Hà Nội', region: 'Bắc', lon: 105.84, lat: 21.03 },
  bachdang: { label: 'Bạch Đằng', region: 'Bắc', lon: 106.77, lat: 20.93 },
  dienbien: { label: 'Điện Biên', region: 'Bắc', lon: 103.02, lat: 21.39 },
  ninhbinh: { label: 'Ninh Bình', region: 'Bắc', lon: 105.86, lat: 20.28 },
  hue: { label: 'Huế', region: 'Trung', lon: 107.58, lat: 16.47 },
  cuchi: { label: 'Củ Chi', region: 'Nam', lon: 106.46, lat: 11.14 },
} satisfies Record<string, { label: string; region: Region; lon: number; lat: number }>;

type PlaceId = keyof typeof places;

const sites: { name: string; place: PlaceId; city: string; year: string; desc: string }[] = [
  { name: 'Hoàng thành Thăng Long', place: 'hanoi', city: 'Hà Nội', year: '1010', desc: 'Trung tâm kinh thành Thăng Long, di sản thế giới UNESCO.' },
  { name: 'Văn Miếu – Quốc Tử Giám', place: 'hanoi', city: 'Hà Nội', year: '1070', desc: 'Nơi có trường đại học đầu tiên của Việt Nam và 82 bia tiến sĩ.' },
  { name: 'Nhà tù Hỏa Lò', place: 'hanoi', city: 'Hà Nội', year: '1896', desc: 'Nhà tù do thực dân Pháp xây, chứng tích đấu tranh cách mạng.' },
  { name: 'Sông Bạch Đằng', place: 'bachdang', city: 'Hải Phòng – Quảng Ninh', year: '938 / 1288', desc: 'Chiến thắng 938 chấm dứt Bắc thuộc; trận 1288 đánh tan quân Nguyên.' },
  { name: 'Điện Biên Phủ', place: 'dienbien', city: 'Điện Biên', year: '1954', desc: 'Chiến thắng kết thúc cuộc kháng chiến chống Pháp.' },
  { name: 'Chùa Bái Đính', place: 'ninhbinh', city: 'Ninh Bình', year: 'Cổ tự', desc: 'Quần thể chùa gồm khu cổ tự trên núi và khu chùa mới.' },
  { name: 'Cố đô Huế', place: 'hue', city: 'TP. Huế', year: '1802', desc: 'Kinh đô triều Nguyễn, quần thể di tích được UNESCO công nhận.' },
  { name: 'Địa đạo Củ Chi', place: 'cuchi', city: 'TP. Hồ Chí Minh', year: '1948', desc: 'Hệ thống đường hầm nhiều tầng dùng trong kháng chiến.' },
];

// Ảnh có sẵn trong public/images; ảnh chưa được chép vào sẽ hiện khung chờ
const siteImages: Record<string, string> = {
  'Hoàng thành Thăng Long': '/images/landmarks/hoang-thanh-thang-long.jpg',
  'Văn Miếu – Quốc Tử Giám': '/images/landmarks/van-mieu-quoc-tu-giam.jpg',
  'Sông Bạch Đằng': '/images/events/x-e-bach-dang-co.jpg',
  'Điện Biên Phủ': '/images/museum/anh-tu-lieu-dien-bien-phu.jpg',
  'Cố đô Huế': '/images/landmarks/co-do-hue.jpg',
  'Địa đạo Củ Chi': '/images/periods/x-45-cuchi.jpg',
  'Nhà tù Hỏa Lò': '/images/landmarks/nha-tu-hoa-lo.jpg',
  'Chùa Bái Đính': '/images/landmarks/chua-bai-dinh.jpg',
};

const filters = ['Tất cả', 'Bắc', 'Trung', 'Nam'] as const;

export default function MapPage() {
  const [region, setRegion] = useState<(typeof filters)[number]>('Tất cả');
  const [selected, setSelected] = useState(sites[0]);

  const photo = siteImages[selected.name];
  const credit = photo ? getImageByPath(photo) : undefined;

  const inRegion = (id: PlaceId) => region === 'Tất cả' || places[id].region === region;
  const visible = sites.filter((s) => inRegion(s.place));

  const chooseRegion = (next: (typeof filters)[number]) => {
    setRegion(next);
    const first = sites.find((s) => next === 'Tất cả' || places[s.place].region === next);
    if (first) setSelected(first);
  };

  return (
    <>
      <PageHero
        eyebrow="Bản đồ lịch sử"
        title="Bản đồ tương tác di sản"
        description="Chọn một điểm trên bản đồ hoặc trong danh sách để tìm hiểu địa danh gắn với lịch sử Việt Nam."
      />
      <section className="bg-paper py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="rounded-md border border-line bg-paper-alt p-3 sm:p-6 lg:col-span-3">
            <VietnamMap>
              {(Object.keys(places) as PlaceId[]).filter(inRegion).map((id) => {
                const place = places[id];
                const here = sites.filter((s) => s.place === id);
                const active = selected.place === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelected(here[0])}
                    style={pinPosition(place.lon, place.lat)}
                    aria-label={`${place.label}: ${here.length} địa danh`}
                    aria-pressed={active}
                    className="group absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
                  >
                    <span className={`flex items-center justify-center rounded-full border-2 border-[#641E24] bg-[#C9A45C] text-[10px] font-bold text-[#171717] shadow transition-transform group-hover:scale-125 ${active ? 'h-6 w-6 ring-4 ring-[#C9A45C]/40' : 'h-4 w-4'}`}>
                      {here.length > 1 ? here.length : ''}
                    </span>
                    <span className={`pointer-events-none absolute right-full whitespace-nowrap rounded-sm bg-paper-alt px-1.5 py-0.5 text-xs font-semibold shadow ${active ? 'block' : 'hidden group-hover:block group-focus-visible:block'}`}>
                      {place.label}
                    </span>
                  </button>
                );
              })}
            </VietnamMap>
          </div>

          <div className="lg:col-span-2">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo miền">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => chooseRegion(f)}
                  aria-pressed={region === f}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium ${region === f ? 'border-[#641E24] bg-[#641E24] text-[#F5F0E6] dark:border-[#C9A45C] dark:bg-[#C9A45C] dark:text-[#171717]' : 'border-line bg-paper-alt hover:border-[#C9A45C]'}`}
                >
                  {f === 'Tất cả' ? f : `Miền ${f}`}
                </button>
              ))}
            </div>

            <div aria-live="polite" className="mt-5 rounded-md border border-[#C9A45C]/60 bg-paper-alt p-5">
              {photo && (
                <figure className="mb-4">
                  <HeritageImage key={photo} src={photo} alt={credit?.alt ?? selected.name} className="h-48 rounded-md"
                    fallback={<div className="flex h-48 items-center justify-center rounded-md border border-dashed border-line text-sm text-ink-soft">Chưa có ảnh</div>}
                  />
                  {credit && (
                    <figcaption className="mt-1 text-xs text-ink-soft">
                      Ảnh: <a href={credit.sourceUrl} target="_blank" rel="noreferrer" className="underline">{credit.author}</a>, {credit.license}
                    </figcaption>
                  )}
                </figure>
              )}
              <h2 className="font-display text-2xl font-bold">{selected.name}</h2>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
                <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4" />{selected.city}</span>
                <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{selected.year}</span>
              </p>
              <p className="mt-3 leading-relaxed text-ink-soft">{selected.desc}</p>
            </div>

            <ul className="mt-4 divide-y divide-line">
              {visible.map((s) => (
                <li key={s.name}>
                  <button
                    type="button"
                    onClick={() => setSelected(s)}
                    aria-pressed={selected.name === s.name}
                    className={`flex w-full items-center justify-between gap-3 px-2 py-3 text-left hover:bg-[#C9A45C]/10 ${selected.name === s.name ? 'bg-[#C9A45C]/15 font-semibold' : ''}`}
                  >
                    <span>{s.name}</span>
                    <span className="shrink-0 text-xs text-ink-soft">{s.year}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}