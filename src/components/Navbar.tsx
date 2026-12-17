import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, ShoppingBag, X } from 'lucide-react';
import { BRAND_NAME, NAV_LINKS } from '../data/thriftKicksData';

interface NavbarProps {
  isOverHero: boolean;
  cartCount: number;
  onOpenCart: () => void;
  onScrollTo: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isOverHero,
  cartCount,
  onOpenCart,
  onScrollTo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    onScrollTo(href);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
          isOverHero
            ? 'border-b border-white/10 bg-[#0A0A0A] text-white'
            : 'border-b border-[#EDEDED] bg-white/90 text-[#0A0A0A] backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#hero');
            }}
            className="font-display text-2xl font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {BRAND_NAME}
          </a>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                  isOverHero ? 'text-white' : 'text-[#0A0A0A]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Desktop Cart + Shop Now / Mobile Cart + Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-150 active:scale-95 ${
                isOverHero
                  ? 'border-white/20 bg-[#141414] text-white hover:bg-[#222222]'
                  : 'border-[#EDEDED] bg-white text-[#0A0A0A] hover:bg-neutral-100'
              }`}
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FDE800] px-1 text-[11px] font-bold text-[#0A0A0A] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('#shop')}
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#FDE800] px-5 py-2.5 text-sm font-semibold text-[#0A0A0A] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#f2de00] active:scale-95"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden transition-transform duration-150 active:scale-95 ${
                isOverHero
                  ? 'text-white hover:bg-white/10'
                  : 'text-[#0A0A0A] hover:bg-neutral-100'
              }`}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Slide-In Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A0A0A] px-6 py-6 text-white md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-tight">
                {BRAND_NAME}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCart();
                  }}
                  aria-label={`Open shopping bag with ${cartCount} items`}
                  className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141414] text-white active:scale-95"
                >
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FDE800] px-1 text-[11px] font-bold text-[#0A0A0A] tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white active:scale-95"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
            </div>

            <nav aria-label="Mobile links" className="flex flex-col gap-6 my-auto">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={item.href}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx + 0.08 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="font-display text-4xl font-bold uppercase tracking-tight text-white transition-colors hover:text-[#FDE800]"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-white/15 pt-6">
              <button
                type="button"
                onClick={() => handleLinkClick('#shop')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FDE800] py-3.5 text-base font-bold text-[#0A0A0A] active:scale-[0.98]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
