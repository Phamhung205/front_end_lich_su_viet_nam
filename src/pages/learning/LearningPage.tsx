import PageHero from '../../components/common/PageHero';
import { lessons } from '../../data/museum';
import { BookOpen, Clock, GraduationCap } from 'lucide-react';

const levelColor: Record<string, string> = {
  'Cơ bản': 'bg-[#3E5C4B]/15 text-[#2E5C46] dark:bg-[#3E5C4B]/30 dark:text-[#9DC4AE]',
  'Nâng cao': 'bg-[#641E24]/10 text-[#641E24] dark:bg-[#641E24]/40 dark:text-[#E8B4B8]',
};

export default function LearningPage() {
  return (
    <>
      <PageHero
        eyebrow="Học tập"
        title="Bài học lịch sử Việt Nam"
        description="Chương trình học được chia theo thời kỳ — đăng nhập để lưu tiến độ và nhận huy hiệu khi hoàn thành bài học."
      >
        <div className="flex flex-wrap gap-6 text-sm text-ink-soft">
          <span className="flex items-center gap-2"><BookOpen className="h-4 w-4 text-[#641E24] dark:text-[#C9A45C]" />{lessons.length} bài học</span>
          <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-[#641E24] dark:text-[#C9A45C]" />~9 giờ nội dung</span>
          <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-[#641E24] dark:text-[#C9A45C]" />Mọi cấp độ</span>
        </div>
      </PageHero>
      <section className="bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ol className="space-y-5">
            {lessons.map((lesson, i) => (
              <li
                key={lesson.id}
                className="group flex flex-col gap-4 rounded-md border border-line bg-paper-alt p-5 transition-all hover:border-[#C9A45C]/60 hover:shadow-md sm:flex-row sm:items-center sm:p-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm bg-[#641E24] font-display text-lg font-bold text-[#C9A45C] dark:bg-[#222222] dark:ring-1 dark:ring-[#C9A45C]/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg font-bold text-inherit">{lesson.title}</h2>
                    <span className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${levelColor[lesson.level]}`}>{lesson.level}</span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#641E24] dark:text-[#C9A45C]">{lesson.period}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{lesson.description}</p>
                </div>
                <div className="flex shrink-0 items-center gap-4 sm:flex-col sm:items-end">
                  <span className="flex items-center gap-1.5 text-xs text-ink-soft">
                    <Clock className="h-3.5 w-3.5" />
                    {lesson.duration}
                  </span>
                  <button
                    type="button"
                    className="rounded-sm bg-[#641E24] px-4 py-2.5 min-h-11 text-xs font-semibold text-[#F5F0E6] transition-colors hover:bg-[#7E2A30] dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E]"
                  >
                    Bắt đầu học
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-center text-sm text-ink-soft">
            Nội dung bài học đang được biên soạn — đăng nhập để được thông báo khi mở.
          </p>
        </div>
      </section>
    </>
  );
}
