import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FOOTER_COPY, NAV_LINKS } from '../data/thriftKicksData';

interface BrandFooterProps {
  onScrollTo: (href: string) => void;
}

export const BrandFooter: React.FC<BrandFooterProps> = ({ onScrollTo }) => {
  const [activeFooterLink, setActiveFooterLink] = useState('home');

  const handleLink = (id: string, href: string) => {
    setActiveFooterLink(id);
    onScrollTo(href);
  };

  return (
    <footer className="relative w-full overflow-hidden bg-white pt-4">
      <div className="relative rounded-t-[36px] bg-[#0A0A0A] px-4 pt-12 pb-10 text-white sm:rounded-t-[48px] sm:px-6 sm:pt-16 lg:px-8">
        <div className="mx-auto max-w-[1240px]">
          {/* Wordmark Zone with Floating Labels + Tilted Polaroid */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto flex max-w-[1100px] flex-col items-center pt-4"
          >
            {/* Top small labels: "The vibe" & "Brand" */}
            <div className="mb-1 flex w-full items-center justify-between px-4 text-xs font-medium text-white/85 sm:px-16 sm:text-sm">
              <span>{FOOTER_COPY.leftLabel}</span>
              <span>{FOOTER_COPY.rightLabel}</span>
            </div>

            {/* Enormous Yellow Gradient Wordmark + Overlapping Polaroid */}
            <div className="relative flex w-full items-center justify-center select-none">
              <h2
                className="font-display text-center text-[17.5vw] leading-[0.82] font-bold tracking-tight sm:text-[14vw] lg:text-[175px]"
                style={{
                  background:
                    'linear-gradient(180deg, #FDE800 32%, rgba(253, 232, 0, 0.14) 92%, rgba(253, 232, 0, 0) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {FOOTER_COPY.wordmark}
              </h2>

              {/* Tilted Polaroid overlapping wordmark */}
              <div
                className="absolute -top-6 left-[58%] z-10 w-[86px] -translate-x-1/2 rotate-[9deg] overflow-hidden rounded-[16px] border-[4px] border-white bg-white shadow-xl sm:-top-8 sm:w-[126px] sm:rounded-[20px] sm:border-[5px] lg:w-[144px]"
              >
                <img
                  src={FOOTER_COPY.polaroidImage}
                  alt={FOOTER_COPY.polaroidAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/4.6] w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Overlapping Big Yellow Rounded Card with Top Corner Screw Dots */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 -mt-5 rounded-[28px] bg-[#FDE800] px-6 pt-9 pb-7 text-[#0A0A0A] shadow-xl sm:-mt-8 sm:px-10 sm:pt-11 sm:pb-9"
          >
            {/* Two black "screw" dots at top corners */}
            <span
              aria-hidden="true"
              className="absolute left-5 top-4 h-3.5 w-3.5 rounded-full bg-[#121212] sm:left-7 sm:top-5 sm:h-4 sm:w-4"
            />
            <span
              aria-hidden="true"
              className="absolute right-5 top-4 h-3.5 w-3.5 rounded-full bg-[#121212] sm:right-7 sm:top-5 sm:h-4 sm:w-4"
            />

            <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-12 md:gap-8">
              <h3 className="font-display text-3xl leading-[1.02] font-bold tracking-tight text-[#0A0A0A] sm:text-4xl md:col-span-6 lg:text-[2.75rem]">
                {FOOTER_COPY.cardHeading}
              </h3>

              <p className="text-sm leading-relaxed text-[#2C2F1E] sm:text-base md:col-span-6 md:max-w-[42ch] md:justify-self-end">
                {FOOTER_COPY.cardDescription}
              </p>
            </div>

            {/* Bottom row of links separated by thin vertical dividers */}
            <nav
              aria-label="Footer navigation"
              className="mt-7 grid grid-cols-4 items-center divide-x divide-[#0A0A0A]/25 border-t border-[#0A0A0A]/10 pt-5 text-center"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeFooterLink === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink(link.id, link.href);
                    }}
                    className={`px-2 py-1 text-xs font-medium text-[#0A0A0A] whitespace-nowrap transition-opacity hover:opacity-70 sm:text-sm ${
                      isActive ? 'underline decoration-2 underline-offset-8' : ''
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </motion.div>

          {/* Small Copyright Line */}
          <p className="mt-7 text-center text-xs text-white/55">
            {FOOTER_COPY.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
};
