import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, X } from 'lucide-react';
import {
  formatPKR,
  getWhatsAppOrderUrl,
  Product,
  PRODUCT_US_SIZES,
} from '../data/thriftKicksData';

interface ProductDetailModalProps {
  product: Product | null;
  isLiked: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onOrderNow?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isLiked,
  onClose,
  onToggleWishlist,
  onOrderNow,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('US 9');

  useEffect(() => {
    if (product) {
      setSelectedSize('US 9');
    }
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-detail-title"
        >
          {/* Blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="no-scrollbar relative z-10 max-h-[90vh] w-full max-w-[430px] overflow-y-auto rounded-[28px] bg-white p-5 shadow-2xl sm:p-6"
          >
            {/* Studio Image Card */}
            <div className="relative rounded-[22px] bg-[#F2F2F2] p-4 sm:p-5">
              <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden">
                <img
                  src={product.image}
                  alt={product.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </div>

              {/* Wishlist Heart Button (top-left) */}
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isLiked
                    ? `Remove ${product.name} from wishlist`
                    : `Add ${product.name} to wishlist`
                }
                aria-pressed={isLiked}
                className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-xs transition-transform hover:scale-105 active:scale-90"
              >
                <Heart
                  className={`h-5 w-5 transition-colors ${
                    isLiked
                      ? 'fill-[#EF4444] text-[#EF4444]'
                      : 'text-[#0A0A0A]'
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Close Button (top-right corner) */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close product details"
                className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0A0A0A] shadow-md transition-transform hover:scale-105 active:scale-90"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Category & Colorway */}
            <p className="mt-5 text-[13px] font-medium text-[#6B7280] sm:text-sm">
              {product.category}
              <span className="mx-2 text-[#9CA3AF]" aria-hidden="true">
                ·
              </span>
              {product.colorway}
            </p>

            {/* Product Name */}
            <h2
              id="product-detail-title"
              className="mt-1.5 text-[26px] leading-tight font-bold tracking-tight text-[#0A0A0A] sm:text-[28px]"
            >
              {product.name}
            </h2>

            {/* Current Price & Strikethrough Price */}
            <div className="mt-2.5 flex items-baseline gap-3">
              <span className="text-[22px] font-bold tracking-tight text-[#0A0A0A] tabular-nums sm:text-2xl">
                {formatPKR(product.price)}
              </span>
              <span className="text-base font-medium text-[#9CA3AF] line-through tabular-nums sm:text-lg">
                {formatPKR(product.originalPrice)}
              </span>
            </div>

            {/* Description */}
            <p className="mt-3.5 text-[15px] leading-[1.6] text-[#4B5563]">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#0A0A0A]">
                  Select Size
                </span>
                <span className="text-sm font-medium text-[#6B7280]">
                  {selectedSize}
                </span>
              </div>

              <div
                className="mt-3 grid grid-cols-4 gap-2.5"
                role="radiogroup"
                aria-label="Select shoe size"
              >
                {PRODUCT_US_SIZES.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full py-2.5 text-sm transition-all duration-150 active:scale-95 ${
                        isSelected
                          ? 'bg-[#0A0A0A] font-semibold text-white'
                          : 'bg-[#F5F5F5] font-medium text-[#0A0A0A] hover:bg-[#EAEAEA]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Order Now WhatsApp CTA */}
            <a
              href={getWhatsAppOrderUrl({
                name: product.name,
                price: product.price,
                category: product.category,
                size: selectedSize,
              })}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onOrderNow?.(product)}
              className="mt-6 flex w-full items-center justify-center rounded-full bg-[#0A0A0A] py-4 text-[15px] font-semibold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
            >
              Order Now — {formatPKR(product.price)}
            </a>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
