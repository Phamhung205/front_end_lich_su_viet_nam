import { useState, type ReactNode } from 'react';

interface HeritageImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallback?: ReactNode;
}

/** Ảnh di sản — tự động fallback về placeholder nếu tải lỗi. */
export default function HeritageImage({ src, alt, className = '', imgClassName = '', loading = 'lazy', fallback }: HeritageImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <div className={className}>{fallback ?? null}</div>;
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
