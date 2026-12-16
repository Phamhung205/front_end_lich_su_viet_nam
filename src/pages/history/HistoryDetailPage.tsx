import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import PageHero from '../../components/common/PageHero';
import EraArt from '../../components/common/EraArt';
import HeritageImage from '../../components/common/HeritageImage';
import { getImageByPath, imageLibrary } from '../../data/imageLibrary';
import ImageGallery from '../../components/common/ImageGallery';
import { periods, getPeriodBySlug } from '../../data/periods';

export default function HistoryDetailPage() {
  const { slug } = useParams();
  const period = slug ? getPeriodBySlug(slug) : undefined;

  if (!period) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold">Không tìm thấy thời kỳ</h1>
        <Link to="/lich-su" className="mt-4 inline-flex items-center gap-2 text-[#641E24] dark:text-[#C9A45C]">
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách
        </Link>
      </div>
    );
  }

  const others = periods.filter((p) => p.slug !== period.slug).slice(0, 3);
  const gallery = imageLibrary.filter((i) => i.relatedPeriod === period.name && i.filePath !== period.image);

  return (
    <article>
      <PageHero eyebrow="Thời kỳ lịch sử" title={period.name} description={period.shortDesc}>
        <span className="inline-flex items-center gap-2 rounded-sm border border-[#641E24]/30 px-3 py-1.5 text-sm font-medium text-[#641E24] dark:border-[#C9A45C]/40 dark:text-[#C9A45C]">
          <Clock className="h-4 w-4" />
          {period.years}
        </span>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {period.image ? (
              <HeritageImage
                src={period.image}
                alt={getImageByPath(period.image)?.alt ?? period.name}
                className="mb-8 h-64 rounded-md sm:h-80"
                fallback={<EraArt tone={period.tone} label={period.name} className="mb-8 h-64 rounded-md sm:h-80" />}
              />
            ) : (
              <EraArt tone={period.tone} label={period.name} className="mb-8 h-64 rounded-md sm:h-80" />
            )}
            <div className="prose-custom">
              <p className="text-lg leading-relaxed text-ink-soft">{period.description}</p>
            </div>

            <div className="mt-10 rounded-md border border-line bg-paper-alt p-6">
              <h2 className="font-display text-xl font-bold">Dấu mốc tiêu biểu</h2>
              <ul className="mt-4 space-y-3">
                {period.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-ink-soft">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#641E24] dark:bg-[#C9A45C]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="rounded-md border border-line bg-paper-alt p-6">
              <h3 className="font-display text-lg font-bold">Thời kỳ khác</h3>
              <ul className="mt-4 space-y-2">
                {others.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/lich-su/${p.slug}`} className="group flex items-center justify-between py-2 text-sm text-ink-soft hover:text-[#641E24] dark:hover:text-[#C9A45C]">
                      {p.name}
                      <ArrowRight className="h-4 w-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link to="/lich-su" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#641E24] dark:text-[#C9A45C]">
                <ArrowLeft className="h-4 w-4" /> Tất cả thời kỳ
              </Link>
            </div>

            <div className="rounded-md bg-[#641E24] p-6 text-[#F5F0E6] dark:bg-[#222222] dark:ring-1 dark:ring-[#C9A45C]/30">
              <h3 className="font-display text-lg font-bold text-[#C9A45C]">Học bài này</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#F5F0E6]/75">
                Bài học chuyên sâu về {period.name.toLowerCase()} đang được biên soạn — đăng nhập để nhận thông báo.
              </p>
              <Link to="/hoc-tap" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C9A45C] hover:underline">
                Đến trang học tập <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        <ImageGallery images={gallery} title={`Tư liệu hình ảnh — ${period.name}`} />
      </div>
    </article>
  );
}
