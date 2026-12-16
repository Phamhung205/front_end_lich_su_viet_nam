import { useMemo, useState } from 'react';
import PageHero from '../../components/common/PageHero';
import MuseumCard from '../../components/cards/MuseumCard';
import { museumItems } from '../../data/museum';

const categories = ['Tất cả', 'Hiện vật', 'Di tích', 'Tư liệu', 'Nghệ thuật'] as const;

export default function MuseumPage() {
  const [cat, setCat] = useState<(typeof categories)[number]>('Tất cả');

  const filtered = useMemo(
    () => (cat === 'Tất cả' ? museumItems : museumItems.filter((m) => m.category === cat)),
    [cat]
  );

  return (
    <>
      <PageHero
        eyebrow="Bảo tàng số"
        title="Triển lãm di sản kỹ thuật số"
        description="Bộ sưu tập hiện vật, di tích, tư liệu và nghệ thuật lịch sử Việt Nam được số hóa — khám phá như đang bước vào một phòng triển lãm."
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-sm border px-4 py-2.5 min-h-11 text-sm font-medium transition-all ${
                  cat === c
                    ? 'border-[#641E24] bg-[#641E24] text-[#F5F0E6] dark:border-[#C9A45C] dark:bg-[#C9A45C] dark:text-[#171717]'
                    : 'border-line text-ink-soft hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <MuseumCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
