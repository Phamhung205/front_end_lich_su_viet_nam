import { motion } from 'framer-motion';
import { Landmark } from 'lucide-react';
import type { TimelineEvent } from '../../types';

interface TimelineItemProps {
  event: TimelineEvent;
  index: number;
  highlight?: boolean;
}

export default function TimelineItem({ event, index, highlight = false }: TimelineItemProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="relative flex gap-5 pb-10 pl-2 last:pb-0 sm:gap-8"
    >
      {/* Đường timeline dọc */}
      <div className="absolute left-[7px] top-9 h-full w-px bg-gradient-to-b from-[#C9A45C]/60 via-[#C9A45C]/30 to-transparent sm:left-[11px]" />

      {/* Nút chấm */}
      <div
        className={`relative z-10 mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
          highlight ? 'border-[#641E24] bg-[#641E24] dark:border-[#C9A45C] dark:bg-[#C9A45C]' : 'border-[#C9A45C] bg-paper'
        }`}
      >
        {highlight && <span className="h-1.5 w-1.5 rounded-full bg-[#F5F0E6] dark:bg-[#171717]" />}
      </div>

      {/* Nội dung */}
      <div className={`flex-1 rounded-md border p-4 sm:p-5 ${highlight ? 'border-[#641E24]/40 bg-[#641E24]/[0.06] dark:border-[#C9A45C]/40 dark:bg-[#C9A45C]/[0.05]' : 'border-line bg-paper-alt'}`}>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-2xl font-bold text-[#641E24] dark:text-[#C9A45C] sm:text-3xl">{event.year}</span>
          <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">{event.era}</span>
        </div>
        <h4 className="mt-1.5 font-display text-base font-bold text-inherit sm:text-lg">{event.title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-ink-soft">{event.description}</p>
        <div className="mt-2 flex items-center gap-1.5 text-xs text-ink-soft">
          <Landmark className="h-3.5 w-3.5" />
          Mốc lịch sử tiêu biểu
        </div>
      </div>
    </motion.li>
  );
}
