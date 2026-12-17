import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPKR, WHATSAPP_NUMBER } from '../data/thriftKicksData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#EDEDED] px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0A0A0A]" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                  Your Bag
                </h2>
                <span className="text-sm font-medium text-[#555B66] tabular-nums">
                  ({totalCount})
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EDEDED] text-[#0A0A0A] transition-colors hover:bg-neutral-100 active:scale-95"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF8F5] text-[#555B66]">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="mt-4 text-base font-semibold text-[#0A0A0A]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 max-w-[26ch] text-sm text-[#555B66]">
                    Add a pair from our latest drops to start building your rotation.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 rounded-full bg-[#FDE800] px-6 py-2.5 text-sm font-bold text-[#0A0A0A] transition-transform active:scale-95"
                  >
                    Browse Kicks
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-4 rounded-[20px] border border-[#EDEDED] bg-[#FAF8F5] p-3"
                    >
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[14px] bg-[#F2F2F2] p-1.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="truncate text-sm font-semibold text-[#0A0A0A]">
                              {item.name}
                            </h3>
                            <p className="text-xs text-[#555B66]">
                              {item.category}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#555B66] transition-colors hover:text-[#EF4444]"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#EDEDED] bg-white p-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-neutral-100"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center rounded-full text-[#0A0A0A] hover:bg-neutral-100"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#0A0A0A] tabular-nums">
                            {formatPKR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#EDEDED] bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm text-[#555B66]">
                  <span>Shipping</span>
                  <span className="font-medium text-[#0A0A0A]">Complimentary</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-base font-semibold text-[#0A0A0A]">
                    Subtotal
                  </span>
                  <span className="text-xl font-bold text-[#0A0A0A] tabular-nums">
                    {formatPKR(subtotal)}
                  </span>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    [
                      'Assalam-o-Alaikum! I would like to order from Thrift Kicks:',
                      ...items.map(
                        (i) =>
                          `- ${i.name} x${i.quantity} (${formatPKR(
                            i.price * i.quantity
                          )})`
                      ),
                      `Total: ${formatPKR(subtotal)}`,
                    ].join('\n')
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#FDE800] py-3.5 text-sm font-bold text-[#0A0A0A] transition-transform hover:bg-[#f2de00] active:scale-[0.98]"
                >
                  <span>Order Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
