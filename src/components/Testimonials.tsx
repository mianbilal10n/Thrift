import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { TESTIMONIALS, TESTIMONIALS_COPY } from '../data/thriftKicksData';

export const Testimonials: React.FC = () => {
  return (
    <section id="about" className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Centered Header + Avatar Stack + Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="font-display mx-auto max-w-[18ch] text-[2.25rem] leading-[1.06] font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
            <span className="block">{TESTIMONIALS_COPY.headingLine1}</span>
            <span className="block">{TESTIMONIALS_COPY.headingLine2}</span>
          </h2>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            {/* Overlapping Circular Avatars */}
            <div className="flex -space-x-3">
              {TESTIMONIALS_COPY.stackAvatars.map((av, idx) => (
                <div
                  key={idx}
                  className="h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-neutral-100 shadow-xs"
                >
                  <img
                    src={av.src}
                    alt={av.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full scale-110 object-cover"
                  />
                </div>
              ))}
            </div>

            {/* 5 Gold Stars + 4.5/5 + Trusted By 100+ Customer */}
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-1.5 sm:justify-start">
                <div className="flex items-center gap-0.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[#FFC107] text-[#FFC107]"
                    />
                  ))}
                </div>
                <span className="ml-1 text-base font-bold text-[#0A0A0A] tabular-nums">
                  {TESTIMONIALS_COPY.ratingScore}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-[#555B66]">
                {TESTIMONIALS_COPY.trustedText}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Testimonial Cards: Horizontal Swipe Snap Carousel on Mobile, 3-Column Grid on Tablet/Desktop */}
        <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 no-scrollbar md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {TESTIMONIALS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex min-w-[84%] snap-center flex-col justify-between rounded-[24px] border border-[#EDEDED] bg-white p-6 shadow-soft transition-transform duration-200 hover:-translate-y-1 sm:min-w-[60%] md:min-w-0"
            >
              <div>
                {/* Large light-grey quote mark */}
                <span
                  aria-hidden="true"
                  className="block font-serif text-7xl leading-[0.7] font-black text-[#E5E5E5] select-none"
                >
                  &ldquo;
                </span>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#0A0A0A] sm:text-[15px]">
                  {item.quote}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full bg-neutral-100">
                  <img
                    src={item.avatar}
                    alt={`${item.name}, ${item.role}`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full scale-110 object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#0A0A0A]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#555B66] sm:text-sm">
                    {item.role}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
