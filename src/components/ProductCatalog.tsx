import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart } from 'lucide-react';
import {
  CATALOG_COPY,
  FILTER_CATEGORIES,
  FilterCategory,
  formatPKR,
  getWhatsAppOrderUrl,
  Product,
} from '../data/thriftKicksData';
import { LazyImage } from './LazyImage';
import { ProductDetailModal } from './ProductDetailModal';

interface ProductCatalogProps {
  products: Product[];
  activeCategory: FilterCategory;
  onSelectCategory: (cat: FilterCategory) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  activeCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((item) => item.category === activeCategory);

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="shop"
      className="w-full bg-[#FAF8F5] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Section 4 Header: Split Heading & Subtext */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <h2 className="font-display max-w-[14ch] text-[2.25rem] leading-[1.02] font-bold tracking-tight text-[#0A0A0A] sm:text-5xl">
            {CATALOG_COPY.heading}
          </h2>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#555B66] sm:text-[15px]">
            {CATALOG_COPY.description}
          </p>
        </motion.div>

        {/* Filter Chips */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          role="tablist"
          aria-label="Filter sneakers by style"
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:justify-start sm:gap-3"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`rounded-full border px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 active:scale-95 sm:px-6 sm:text-sm ${
                  isActive
                    ? 'border-[#FDE800] bg-[#FDE800] text-[#0A0A0A] shadow-xs'
                    : 'border-[#EDEDED] bg-white text-[#0A0A0A] hover:border-neutral-300 hover:bg-neutral-50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </motion.div>

        {/* Section 5: Responsive Product Grid (2 col mobile, 3 tablet, 4 desktop) */}
        <motion.div
          layout
          className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => {
              const isLiked = wishlistIds.includes(product.id);
              const isHighlighted =
                hoveredId === product.id || (hoveredId === null && index === 0);
              const isJustAdded = justAddedId === product.id;

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredId(product.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedProduct(product)}
                  className="group flex cursor-pointer flex-col justify-between rounded-[24px] border border-[#EDEDED] bg-white p-3 transition-all duration-200 hover:-translate-y-1 hover:shadow-soft sm:p-4"
                >
                  <div>
                    {/* Light-grey studio image stage + Wishlist Heart */}
                    <div className="relative overflow-hidden rounded-[18px] bg-[#F5F5F5]">
                      <LazyImage
                        src={product.image}
                        alt={product.alt}
                        containerClassName="aspect-[4/3] w-full"
                        className="h-full w-full object-contain p-2 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                      />

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(product.id);
                        }}
                        aria-label={
                          isLiked
                            ? `Remove ${product.name} from wishlist`
                            : `Add ${product.name} to wishlist`
                        }
                        aria-pressed={isLiked}
                        className="absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-xs transition-transform duration-150 hover:scale-110 active:scale-90"
                      >
                        <Heart
                          className={`h-4 w-4 transition-colors duration-150 ${
                            isLiked
                              ? 'fill-[#EF4444] text-[#EF4444]'
                              : 'text-[#555B66]'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Product Name & Bold Price */}
                    <div className="mt-3.5 flex items-baseline justify-between gap-2 px-0.5">
                      <h3 className="truncate text-sm font-medium text-[#0A0A0A] sm:text-[15px]">
                        {product.name}
                      </h3>
                      <span className="shrink-0 text-xs font-bold text-[#0A0A0A] tabular-nums sm:text-sm">
                        {formatPKR(product.price)}
                      </span>
                    </div>
                  </div>

                  {/* Full-Width Pill Order Now WhatsApp Link */}
                  <a
                    href={getWhatsAppOrderUrl({
                      name: product.name,
                      price: product.price,
                      category: product.category,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdd(product);
                    }}
                    className={`mt-3.5 flex w-full items-center justify-center gap-1.5 rounded-full border py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-150 active:scale-95 sm:text-sm ${
                      isJustAdded
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                        : isHighlighted
                        ? 'border-[#FDE800] bg-[#FDE800] text-[#0A0A0A]'
                        : 'border-[#E2E2E2] bg-white text-[#0A0A0A] hover:border-[#FDE800] hover:bg-[#FDE800]'
                    }`}
                  >
                    {isJustAdded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Order Now</span>
                      </>
                    ) : (
                      <span>Order Now</span>
                    )}
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Shoe Card Details Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isLiked={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={onToggleWishlist}
        onOrderNow={handleAdd}
      />
    </section>
  );
};
