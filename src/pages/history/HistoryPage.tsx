import { useMemo, useState } from 'react';
import PageHero from '../../components/common/PageHero';
import HistoryCard from '../../components/cards/HistoryCard';
import { periods } from '../../data/periods';

const eras = ['Tất cả', 'Trước 1000', '1000 – 1400', '1400 – 1800', '1800 – nay'];

function eraOf(years: string): string {
  if (years.includes('TCN') || years.startsWith('Khoảng')) return 'Trước 1000';
  if (years.startsWith('9') || years.startsWith('10') || years.startsWith('11') || years.startsWith('12') || years.startsWith('13')) return '1000 – 1400';
  if (years.startsWith('14') || years.startsWith('15') || years.startsWith('16') || years.startsWith('17')) return '1400 – 1800';
  return '1800 – nay';
}

export default function HistoryPage() {
  const [era, setEra] = useState('Tất cả');

  const filtered = useMemo(() => {
    if (era === 'Tất cả') return periods;
    return periods.filter((p) => eraOf(p.years) === era);
  }, [era]);

  return (
    <>
      <PageHero
        eyebrow="Lịch sử Việt Nam"
        title="Dòng chảy thời gian"
        description="Khám phá toàn bộ hành trình lịch sử dân tộc qua các thời kỳ lớn — từ thuở lập quốc Văn Lang đến công cuộc Đổi mới."
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Bộ lọc thời kỳ */}
          <div className="flex flex-wrap gap-2">
            {eras.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEra(e)}
                className={`rounded-sm border px-4 py-2.5 min-h-11 text-sm font-medium transition-all ${
                  era === e
                    ? 'border-[#641E24] bg-[#641E24] text-[#F5F0E6] dark:border-[#C9A45C] dark:bg-[#C9A45C] dark:text-[#171717]'
                    : 'border-line text-ink-soft hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]'
                }`}
              >
                {e}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <HistoryCard key={p.slug} period={p} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="py-16 text-center text-ink-soft">Không có thời kỳ nào trong nhóm này.</p>
          )}
        </div>
      </section>
    </>
  );
}
