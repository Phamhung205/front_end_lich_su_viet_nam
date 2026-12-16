import PageHero from '../../components/common/PageHero';
import FigureCard from '../../components/cards/FigureCard';
import { figures } from '../../data/figures';

export default function FiguresPage() {
  return (
    <>
      <PageHero
        eyebrow="Thư viện nhân vật"
        title="Những con người làm nên lịch sử"
        description="Từ nữ anh hùng Hai Bà Trưng đến lãnh tụ Hồ Chí Minh — chân dung những nhân vật kiệt xuất đã cống hiến cho độc lập và phát triển của dân tộc."
      />
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
            {figures.map((f, i) => (
              <FigureCard key={f.slug} figure={f} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
