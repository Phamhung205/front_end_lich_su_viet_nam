import { ExternalLink } from 'lucide-react';
import PageHero from '../components/common/PageHero';
import { imagesByCategory } from '../data/imageLibrary';

const categoryLabel: Record<string, string> = {
  hero: 'Ảnh bìa trang chủ',
  periods: 'Ảnh thời kỳ lịch sử',
  figures: 'Ảnh nhân vật',
  events: 'Sự kiện & chiến tranh',
  landmarks: 'Di tích & địa danh',
  museum: 'Hiện vật & tư liệu bảo tàng',
  culture: 'Văn hóa & đời sống',
};

const accuracyLabel: Record<string, string> = {
  'tư liệu': 'Tư liệu lịch sử',
  'tượng/phục dựng': 'Tượng / phục dựng',
  'minh họa': 'Minh họa',
};

export default function CreditsPage() {
  const categories = ['hero', 'periods', 'figures', 'events', 'landmarks', 'museum', 'culture'];

  return (
    <div>
      <PageHero
        eyebrow="MINH BẠCH & TÔN TRỌNG"
        title="Nguồn hình ảnh & giấy phép"
        description="Toàn bộ hình ảnh lịch sử trên VIỆT SỬ được lấy từ các nguồn công khai uy tín, ưu tiên Wikimedia Commons. Mỗi ảnh đều ghi rõ tác giả và giấy phép sử dụng."
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-md border border-line bg-paper-alt p-6 text-sm leading-relaxed text-ink-soft sm:p-8">
          <p>
            VIỆT SỬ cam kết minh bạch nguồn gốc hình ảnh. Các ảnh được phân loại rõ ràng:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {Object.entries(accuracyLabel).map(([k, v]) => (
              <li key={k} className="rounded-sm border border-line px-3 py-1 text-xs font-medium">
                <span className="font-semibold text-[#641E24] dark:text-[#C9A45C]">{k}:</span> {v}
              </li>
            ))}
          </ul>
          <p className="mt-3">
            Ảnh có giấy phép CC BY / CC BY-SA yêu cầu ghi công tác giả — thông tin được liệt kê đầy đủ bên dưới
            và trong tài liệu kỹ thuật <code className="rounded bg-paper px-1.5 py-0.5 text-xs">documentation/IMAGE_ASSET_REPORT.md</code>.
          </p>
        </div>

        {categories.map((cat) => {
          const items = imagesByCategory(cat);
          if (!items.length) return null;
          return (
            <section key={cat} className="mt-12">
              <h2 className="font-display text-2xl font-bold">
                {categoryLabel[cat]} <span className="text-sm font-normal text-ink-soft">({items.length})</span>
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((img) => (
                  <figure
                    key={img.id}
                    className="overflow-hidden rounded-md border border-line bg-paper-alt transition-shadow hover:shadow-md"
                  >
                    <img
                      src={img.filePath}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                    <figcaption className="flex flex-col gap-1.5 p-4 text-sm">
                      <p className="font-semibold text-inherit">{img.title}</p>
                      <p className="text-xs text-ink-soft">{img.description}</p>
                      <p className="mt-1 text-xs text-ink-soft">
                        Tác giả: {img.author || 'Không rõ'} · Giấy phép:{' '}
                        <a
                          href={img.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#641E24] underline-offset-2 hover:underline dark:text-[#C9A45C]"
                        >
                          {img.license} <ExternalLink className="h-3 w-3" />
                        </a>
                      </p>
                      <p className="text-[11px] uppercase tracking-wide text-ink-soft">
                        {accuracyLabel[img.historicalAccuracy]}
                        {img.width && img.height ? ` · ${img.width}×${img.height}` : ''}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
