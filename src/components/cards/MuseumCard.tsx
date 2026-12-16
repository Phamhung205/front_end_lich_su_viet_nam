import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { MuseumItem } from '../../types';
import EraArt from '../common/EraArt';
import HeritageImage from '../common/HeritageImage';
import { getImageByPath } from '../../data/imageLibrary';

interface MuseumCardProps {
  item: MuseumItem;
  index?: number;
}

const categoryLabel: Record<MuseumItem['category'], string> = {
  'Hiện vật': 'Hiện vật',
  'Di tích': 'Di tích',
  'Tư liệu': 'Tư liệu',
  'Nghệ thuật': 'Nghệ thuật',
};

export default function MuseumCard({ item, index = 0 }: MuseumCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-md border border-line bg-paper-alt transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A45C]/60 hover:shadow-[0_24px_48px_-24px_rgba(100,30,36,0.35)]"
    >
      {item.image ? (
        <HeritageImage
          src={item.image}
          alt={getImageByPath(item.image)?.alt ?? item.name}
          className="h-44"
          imgClassName="transition-transform duration-700 group-hover:scale-105"
          fallback={<EraArt tone={item.tone} className="h-44" />}
        />
      ) : (
        <EraArt tone={item.tone} className="h-44" />
      )}
      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-sm border border-[#641E24]/30 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-[#641E24] dark:border-[#C9A45C]/40 dark:text-[#C9A45C]">
            {categoryLabel[item.category]}
          </span>
          <span className="flex items-center gap-1 text-xs text-ink-soft">
            <MapPin className="h-3 w-3" />
            {item.origin}
          </span>
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-inherit">{item.name}</h3>
        <p className="text-xs font-medium italic text-ink-soft">{item.period}</p>
        <p className="text-sm leading-relaxed text-ink-soft line-clamp-3">{item.description}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#641E24] dark:text-[#C9A45C]">
          Xem hiện vật
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </motion.article>
  );
}
