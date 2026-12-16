import { Link } from 'react-router-dom';
import { ArrowRight, Award, BookOpen, Clock, HelpCircle, PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from '../../../components/common/SectionHeading';
import Button from '../../../components/common/Button';
import { lessons } from '../../../data/museum';

const levelColor: Record<string, string> = {
  'Cơ bản': 'bg-[#3E5C4B]/15 text-[#2E5C46] dark:bg-[#3E5C4B]/30 dark:text-[#9DC4AE]',
  'Nâng cao': 'bg-[#641E24]/10 text-[#641E24] dark:bg-[#641E24]/40 dark:text-[#E8B4B8]',
};

export default function LearningSection() {
  const featured = lessons.slice(0, 4);

  return (
    <section className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* Cột giới thiệu */}
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Học tập & thử thách"
              title="Học lịch sử theo cách của riêng bạn"
              description="Hệ thống bài học được chia theo thời kỳ, kèm trắc nghiệm tương tác giúp ghi nhớ lâu hơn — đăng nhập để lưu tiến độ."
            />
            <ul className="mt-8 space-y-4">
              {[
                { icon: BookOpen, title: 'Bài học theo thời kỳ', desc: '8 bài học nền tảng từ dựng nước đến Đổi mới' },
                { icon: HelpCircle, title: 'Trắc nghiệm tương tác', desc: 'Câu hỏi kiểm tra kiến thức sau mỗi bài học' },
                { icon: Award, title: 'Huy hiệu & tiến độ', desc: 'Theo dõi hành trình học tập của bạn (sắp ra mắt)' },
              ].map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#641E24]/25 text-[#641E24] dark:border-[#C9A45C]/40 dark:text-[#C9A45C]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-inherit">{title}</p>
                    <p className="text-sm text-ink-soft">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button to="/hoc-tap">
                Bắt đầu học tập
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/thu-thach" variant="outline">
                Thử thách kiến thức
              </Button>
            </div>
          </div>

          {/* Cột danh sách bài học */}
          <div className="lg:col-span-3">
            <div className="overflow-hidden rounded-md border border-line bg-paper-alt">
              <div className="flex items-center justify-between border-b border-line bg-[#641E24] px-5 py-3.5 dark:bg-[#222222]">
                <span className="font-display text-sm font-bold tracking-wide text-[#F5F0E6] dark:text-[#C9A45C]">
                  BÀI HỌC NỔI BẬT
                </span>
                <PlayCircle className="h-5 w-5 text-[#C9A45C]" />
              </div>
              <ul>
                {featured.map((lesson, i) => (
                  <motion.li
                    key={lesson.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                  >
                    <Link
                      to="/hoc-tap"
                      className="group flex items-center gap-4 border-b border-line px-5 py-4 transition-colors last:border-0 hover:bg-[#641E24]/[0.04] dark:hover:bg-[#C9A45C]/[0.05]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#641E24]/10 font-display text-sm font-bold text-[#641E24] dark:bg-[#C9A45C]/15 dark:text-[#C9A45C]">
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-inherit">{lesson.title}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-soft">
                          <Clock className="h-3 w-3" />
                          {lesson.duration} · {lesson.period}
                        </p>
                      </div>
                      <span className={`hidden shrink-0 rounded-sm px-2 py-1 text-[11px] font-semibold sm:block ${levelColor[lesson.level]}`}>
                        {lesson.level}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-soft transition-all group-hover:translate-x-1 group-hover:text-[#641E24] dark:group-hover:text-[#C9A45C]" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
