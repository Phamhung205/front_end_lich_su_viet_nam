import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import type { HistoricalFigure } from '../../types';
import HeritageImage from '../common/HeritageImage';
import { getImageByPath } from '../../data/imageLibrary';

interface FigureCardProps {
  figure: HistoricalFigure;
  index?: number;
}

const tones = ['hong', 'vang', 'xanh', 'tim'] as const;

export default function FigureCard({ figure, index = 0 }: FigureCardProps) {
  const tone = tones[index % tones.length];
  const initials = figure.name.split(' ').map((w) => w[0]).slice(0, 2).join('');

  const artClasses: Record<string, string> = {
    hong: 'from-[#641E24] to-[#2A0E12] text-[#C9A45C]',
    vang: 'from-[#8A6A2E] to-[#2E2010] text-[#F0D9A8]',
    xanh: 'from-[#3E5C4B] to-[#1A2A22] text-[#C9A45C]',
    tim: 'from-[#6E4460] to-[#281424] text-[#C9A45C]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/nhan-vat/${figure.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper-alt transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A45C]/60 hover:shadow-[0_24px_48px_-24px_rgba(100,30,36,0.35)]"
      >
        <div className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${artClasses[tone]} sm:h-56`}>
          {figure.image ? (
            <HeritageImage
              src={figure.image}
              alt={getImageByPath(figure.image)?.alt ?? figure.name}
              className="absolute inset-0 h-full w-full"
              imgClassName="transition-transform duration-700 group-hover:scale-105"
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <span className="font-display text-6xl font-bold opacity-90 sm:text-7xl">{initials}</span>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
                </div>
              }
            />
          ) : (
            <>
              <span className="font-display text-6xl font-bold opacity-90 sm:text-7xl">{initials}</span>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.12),transparent_60%)]" />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10" />
          <span className="absolute bottom-3 left-4 text-[11px] font-medium uppercase tracking-[0.18em] opacity-80">
            {figure.era}
          </span>
          <Quote className="absolute right-4 top-4 h-5 w-5 opacity-60" />
        </div>
        <div className="flex flex-1 flex-col gap-2 p-5">
          <h3 className="font-display text-lg font-bold text-inherit">{figure.name}</h3>
          <p className="text-xs font-medium tracking-wide text-[#641E24] dark:text-[#C9A45C]">{figure.title}</p>
          <p className="text-sm leading-relaxed text-ink-soft line-clamp-3">{figure.shortDesc}</p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#641E24] dark:text-[#C9A45C]">
            Xem tiểu sử
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
