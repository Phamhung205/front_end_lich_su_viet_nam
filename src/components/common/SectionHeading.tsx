import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export default function SectionHeading({ eyebrow, title, description, align = 'left', dark = false }: SectionHeadingProps) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  const eyebrowColor = dark ? 'text-[#C9A45C]' : 'text-[#641E24] dark:text-[#C9A45C]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${alignCls}`}
    >
      {eyebrow && (
        <span className={`font-display text-sm italic tracking-wide ${eyebrowColor}`}>{eyebrow}</span>
      )}
      <h2 className="font-display text-3xl font-bold leading-tight text-inherit sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-relaxed ${dark ? 'text-[#F5F0E6]/70' : 'text-ink-soft'}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
