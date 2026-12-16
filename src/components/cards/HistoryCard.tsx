import { Link } from 'react-router-dom';
import { ArrowUpRight, Landmark } from 'lucide-react';
import type { HistoryPeriod } from '../../types';
import EraArt from '../common/EraArt';
import HeritageImage from '../common/HeritageImage';
import { getImageByPath } from '../../data/imageLibrary';

interface HistoryCardProps {
  period: HistoryPeriod;
  large?: boolean;
}

export default function HistoryCard({ period, large = false }: HistoryCardProps) {
  return (
    <Link
      to={`/lich-su/${period.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-md border border-line bg-paper-alt transition-all duration-500 hover:-translate-y-1 hover:border-[#C9A45C]/60 hover:shadow-[0_24px_48px_-24px_rgba(100,30,36,0.35)] focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
    >
      <div className="relative">
        {period.image ? (
          <HeritageImage
            src={period.image}
            alt={getImageByPath(period.image)?.alt ?? period.name}
            className={large ? 'h-64 sm:h-72' : 'h-44 sm:h-52'}
            fallback={<EraArt tone={period.tone} label={period.years} className={large ? 'h-64 sm:h-72' : 'h-44 sm:h-52'} />}
          />
        ) : (
          <EraArt tone={period.tone} label={period.years} className={large ? 'h-64 sm:h-72' : 'h-44 sm:h-52'} />
        )}
        <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-[#F5F0E6] backdrop-blur-sm transition-colors group-hover:bg-[#641E24] group-hover:text-[#C9A45C]">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2 text-xs font-medium tracking-wide text-[#C9A45C]">
          <Landmark className="h-3.5 w-3.5" />
          <span>{period.years}</span>
        </div>
        <h3 className="font-display text-xl font-bold leading-snug text-inherit sm:text-2xl">{period.name}</h3>
        <p className={`leading-relaxed text-ink-soft ${large ? 'text-base' : 'text-sm line-clamp-3'}`}>{period.shortDesc}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-[#641E24] dark:text-[#C9A45C]">
          Khám phá
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
