import { useState } from 'react';
import { X } from 'lucide-react';
import type { ImageAsset } from '../../data/imageLibrary';

interface ImageGalleryProps {
  images: ImageAsset[];
  title?: string;
}

/** Lưới ảnh tư liệu liên quan — click để xem lớn. */
export default function ImageGallery({ images, title = 'Hình ảnh liên quan' }: ImageGalleryProps) {
  const [active, setActive] = useState<ImageAsset | null>(null);
  if (!images.length) return null;

  return (
    <section className="mt-12">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((img) => (
          <button
            key={img.id}
            type="button"
            onClick={() => setActive(img)}
            className="group relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-paper-alt transition-all hover:border-[#C9A45C]/60 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#C9A45C]"
          >
            <img
              src={img.filePath}
              alt={img.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-3 pb-2 pt-6 text-left text-[11px] font-medium text-[#F5F0E6] line-clamp-2">
              {img.title}
            </span>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
        >
          <figure className="max-h-[90vh] max-w-4xl overflow-auto rounded-md bg-[#171717] p-3" onClick={(e) => e.stopPropagation()}>
            <img src={active.filePath} alt={active.alt} className="max-h-[75vh] w-auto max-w-full object-contain" />
            <figcaption className="mt-3 text-sm text-[#F5F0E6]/80">
              <p className="font-semibold text-[#F5F0E6]">{active.title}</p>
              <p className="mt-1 text-xs text-[#F5F0E6]/60">
                {active.author || 'Không rõ tác giả'} · {active.license} ·{' '}
                <a href={active.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-[#C9A45C] underline-offset-2 hover:underline">
                  Nguồn
                </a>
              </p>
            </figcaption>
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Đóng"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </figure>
        </div>
      )}
    </section>
  );
}

