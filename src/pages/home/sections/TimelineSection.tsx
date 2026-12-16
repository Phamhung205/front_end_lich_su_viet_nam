import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../../../components/common/SectionHeading';
import TimelineItem from '../../../components/cards/TimelineItem';
import { timeline } from '../../../data/timeline';

const featured = timeline.filter((e) =>
  ['938', '1010', '1288', '1428', '1789', '1945', '1975', '1986'].includes(e.year)
);

export default function TimelineSection() {
  return (
    <section className="border-y border-line bg-paper-alt py-14 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Dòng thời gian"
          title="Những mốc lịch sử tiêu biểu"
          description="Hành trình hơn hai nghìn năm được nén trong từng năm tháng — từ khởi nghĩa Hai Bà Trưng đến công cuộc Đổi mới."
        />

        <ul className="mt-14">
          {featured.map((event, i) => (
            <TimelineItem key={event.year + event.title} event={event} index={i} highlight={['938', '1789', '1945', '1975'].includes(event.year)} />
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            to="/lich-su"
            className="group inline-flex items-center gap-2 rounded-sm border border-[#641E24]/40 px-6 py-3 text-sm font-semibold transition-all hover:border-[#C9A45C] hover:text-[#641E24] dark:hover:text-[#C9A45C]"
          >
            Xem toàn bộ dòng thời gian
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
