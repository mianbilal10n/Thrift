import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { DROP_IMAGES, NEXT_DROP_COPY } from '../data/thriftKicksData';
import { LazyImage } from './LazyImage';

interface NextLevelDropProps {
  onShopDrop: () => void;
}

export const NextLevelDrop: React.FC<NextLevelDropProps> = ({ onShopDrop }) => {
  return (
    <section
      id="drops"
      className="relative w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      {/* Faint dotted halftone texture in top-left and bottom-left background */}
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute -left-8 top-0 h-72 w-72 rounded-full opacity-80 [mask-image:radial-gradient(circle,black_30%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="halftone-bg pointer-events-none absolute -left-10 bottom-0 h-64 w-64 rounded-full opacity-70 [mask-image:radial-gradient(circle,black_28%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 lg:gap-14">
          {/* Left Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-6"
          >
            <h2 className="font-display max-w-[12ch] text-[2.6rem] leading-[0.98] font-bold tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-[3.5rem]">
              {NEXT_DROP_COPY.heading}
            </h2>

            <p className="mt-5 max-w-[40ch] text-sm leading-relaxed text-[#555B66] sm:text-base">
              {NEXT_DROP_COPY.description}
            </p>

            <button
              type="button"
              onClick={onShopDrop}
              className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#FDE800] px-7 py-3.5 text-sm font-bold text-[#0A0A0A] whitespace-nowrap transition-transform duration-150 hover:bg-[#f2de00] hover:-translate-y-0.5 active:scale-95 sm:text-base"
            >
              <span>{NEXT_DROP_COPY.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Right: 3 Stacked Rounded Images */}
          <div className="flex flex-col gap-4 md:col-span-6">
            {DROP_IMAGES.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="overflow-hidden rounded-[24px] bg-neutral-100 shadow-soft transition-transform duration-200 hover:-translate-y-0.5"
              >
                <LazyImage
                  src={img.src}
                  alt={img.alt}
                  containerClassName="aspect-[16/8.6] w-full"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
