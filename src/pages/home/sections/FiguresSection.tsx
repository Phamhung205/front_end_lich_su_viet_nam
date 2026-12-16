import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../../../components/common/SectionHeading';
import FigureCard from '../../../components/cards/FigureCard';
import { figures } from '../../../data/figures';

export default function FiguresSection() {
  const featured = figures.slice(0, 8);
  return (
    <section className="bg-paper py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Thư viện nhân vật"
            title="Nhân vật lịch sử tiêu biểu"
            description="Những con người kiệt xuất đã để lại dấu ấn trong các giai đoạn lịch sử — từ nữ anh hùng đầu tiên đến lãnh tụ vĩ đại của dân tộc."
          />
          <Link
            to="/nhan-vat"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#641E24] underline-offset-4 hover:underline dark:text-[#C9A45C]"
          >
            Xem tất cả nhân vật
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 min-[480px]:grid-cols-2">
          {featured.map((f, i) => (
            <FigureCard key={f.slug} figure={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
