import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Star } from 'lucide-react';
import { FEATURED_PRODUCT, getWhatsAppOrderUrl } from '../data/thriftKicksData';
import { LazyImage } from './LazyImage';

interface FeaturedSneakerProps {
  onAddFeaturedToCart: () => void;
}

export const FeaturedSneaker: React.FC<FeaturedSneakerProps> = ({
  onAddFeaturedToCart,
}) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddFeaturedToCart();
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <section className="w-full bg-[#FAF8F5] pb-14 sm:pb-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-[28px] border border-[#EDEDED] bg-white p-4 shadow-soft sm:p-6 lg:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-10">
            {/* Left (Top on Mobile): Featured Sneaker Visual */}
            <div className="md:col-span-6">
              <div className="overflow-hidden rounded-[22px] bg-[#E5E3DF]">
                <LazyImage
                  src={FEATURED_PRODUCT.image}
                  alt={FEATURED_PRODUCT.alt}
                  containerClassName="aspect-[4/3.6] w-full"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Right (Bottom on Mobile): Title, Description, Price, Rating */}
            <div className="flex flex-col items-start px-1 md:col-span-6 md:px-2">
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
                {FEATURED_PRODUCT.title}
              </h2>

              <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#555B66] sm:mt-4 sm:text-base">
                {FEATURED_PRODUCT.description}
              </p>

              <p className="mt-5 text-3xl font-bold tracking-tight text-[#0A0A0A] tabular-nums sm:text-4xl">
                {FEATURED_PRODUCT.formattedPrice}
              </p>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-4 w-full">
                {/* 4 full gold stars + 1 half star + 4.5 */}
                <div
                  className="flex items-center gap-2"
                  aria-label={`Rated ${FEATURED_PRODUCT.rating} out of 5 stars`}
                >
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3].map((i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-[#FFC107] text-[#FFC107]"
                        aria-hidden="true"
                      />
                    ))}
                    {/* Half-filled 5th star */}
                    <span className="relative inline-flex h-5 w-5">
                      <Star
                        className="h-5 w-5 text-[#FFC107]"
                        aria-hidden="true"
                      />
                      <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                        <Star
                          className="h-5 w-5 fill-[#FFC107] text-[#FFC107]"
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </div>
                  <span className="ml-1 text-xl font-bold text-[#0A0A0A] tabular-nums">
                    {FEATURED_PRODUCT.rating}
                  </span>
                </div>

                <a
                  href={getWhatsAppOrderUrl({
                    name: FEATURED_PRODUCT.title,
                    price: FEATURED_PRODUCT.price,
                    category: 'Featured Drop',
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleAdd}
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold whitespace-nowrap transition-all duration-150 active:scale-95 ${
                    added
                      ? 'bg-[#0A0A0A] text-white'
                      : 'bg-[#FDE800] text-[#0A0A0A] hover:bg-[#f2de00]'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Order Now</span>
                    </>
                  ) : (
                    <span>Order Now</span>
                  )}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
