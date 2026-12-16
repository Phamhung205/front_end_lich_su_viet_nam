import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../../../components/common/SectionHeading';
import HistoryCard from '../../../components/cards/HistoryCard';
import { periods } from '../../../data/periods';

export default function PeriodsSection() {
  return (
    <section id="kham-pha" className="bg-paper py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Khám phá theo thời kỳ"
            title="Mười thời kỳ làm nên lịch sử Việt Nam"
            description="Từ thuở lập quốc đến thời kỳ Đổi mới — mỗi giai đoạn là một chương của hành trình dân tộc, được kể lại qua hình ảnh và tư liệu."
          />
          <Link
            to="/lich-su"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#641E24] underline-offset-4 hover:underline dark:text-[#C9A45C]"
          >
            Xem tất cả thời kỳ
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3">
          {periods.map((p) => (
            <HistoryCard key={p.slug} period={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
