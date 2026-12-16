import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import PageHero from '../../components/common/PageHero';
import HeritageImage from '../../components/common/HeritageImage';
import { getImageByPath, imageLibrary } from '../../data/imageLibrary';
import ImageGallery from '../../components/common/ImageGallery';
import { figures, getFigureBySlug } from '../../data/figures';

export default function FigureDetailPage() {
  const { slug } = useParams();
  const figure = slug ? getFigureBySlug(slug) : undefined;

  if (!figure) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold">Không tìm thấy nhân vật</h1>
        <Link to="/nhan-vat" className="mt-4 inline-flex items-center gap-2 text-[#641E24] dark:text-[#C9A45C]">
          <ArrowLeft className="h-4 w-4" /> Quay lại danh sách
        </Link>
      </div>
    );
  }

  const others = figures.filter((f) => f.slug !== figure.slug).slice(0, 4);
  const gallery = imageLibrary.filter((i) => i.relatedFigure === figure.slug && i.filePath !== figure.image);

  return (
    <article>
      <PageHero eyebrow={figure.era} title={figure.name} description={figure.title}>
        <span className="inline-flex rounded-sm border border-[#641E24]/30 px-3 py-1.5 text-sm font-medium text-[#641E24] dark:border-[#C9A45C]/40 dark:text-[#C9A45C]">
          {figure.years}
        </span>
      </PageHero>

      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        {figure.image && (
          <HeritageImage
            src={figure.image}
            alt={getImageByPath(figure.image)?.alt ?? figure.name}
            className="mb-8 h-72 overflow-hidden rounded-md border border-line sm:h-96"
          />
        )}
        <div className="rounded-md border border-line bg-paper-alt p-6 sm:p-10">
          <p className="text-lg leading-relaxed text-ink-soft">{figure.description}</p>
          {figure.quote && (
            <blockquote className="mt-8 border-l-2 border-[#C9A45C] pl-5 font-display text-lg italic leading-relaxed text-[#641E24] dark:text-[#C9A45C]">
              "{figure.quote}"
            </blockquote>
          )}
        </div>

        <div className="mt-10">
          <h2 className="font-display text-2xl font-bold">Nhân vật khác</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {others.map((f) => (
              <Link
                key={f.slug}
                to={`/nhan-vat/${f.slug}`}
                className="group rounded-md border border-line bg-paper-alt p-4 transition-all hover:border-[#C9A45C]/60 hover:shadow-md"
              >
                <p className="font-display font-bold text-inherit">{f.name}</p>
                <p className="mt-1 line-clamp-2 text-xs text-ink-soft">{f.title}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#641E24] dark:text-[#C9A45C]">
                  Xem tiểu sử <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
          <Link to="/nhan-vat" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#641E24] dark:text-[#C9A45C]">
            <ArrowLeft className="h-4 w-4" /> Tất cả nhân vật
          </Link>
        </div>

        <ImageGallery images={gallery} title={`Tư liệu hình ảnh — ${figure.name}`} />
      </div>
    </article>
  );
}
