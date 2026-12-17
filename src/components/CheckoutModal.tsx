import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { CartItem } from './CartDrawer';
import { formatPKR } from '../data/thriftKicksData';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderSuccess,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `TK-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedOrderId(orderNum);
    onOrderSuccess();
  };

  const handleResetAndClose = () => {
    setConfirmedOrderId(null);
    setName('');
    setEmail('');
    setAddress('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            aria-hidden="true"
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Checkout"
            className="relative z-10 w-full max-w-md rounded-[28px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleResetAndClose}
              aria-label="Close checkout"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#EDEDED] text-[#0A0A0A] hover:bg-neutral-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {confirmedOrderId ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDE800] text-[#0A0A0A]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-4 text-3xl font-bold uppercase text-[#0A0A0A]">
                  Order Confirmed
                </h3>
                <p className="mt-2 text-sm text-[#555B66]">
                  Order <span className="font-semibold text-[#0A0A0A] tabular-nums">{confirmedOrderId}</span> is locked in and preparing for dispatch.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-6 w-full rounded-full bg-[#0A0A0A] py-3 text-sm font-bold text-white transition-transform active:scale-95"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-[#0A0A0A]">
                  Express Checkout
                </h3>
                <p className="mt-1 text-sm text-[#555B66]">
                  Demo order review · Free express shipping included
                </p>

                <div className="mt-4 rounded-[18px] bg-[#FAF8F5] p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#555B66]">
                      {items.reduce((s, i) => s + i.quantity, 0)} pair(s) in bag
                    </span>
                    <span className="font-bold text-[#0A0A0A] tabular-nums">
                      {formatPKR(subtotal)}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-[#0A0A0A]"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Mercer"
                      className="mt-1 w-full rounded-xl border border-[#EDEDED] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-email"
                      className="block text-xs font-semibold text-[#0A0A0A]"
                    >
                      Email Address
                    </label>
                    <input
                      id="checkout-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      className="mt-1 w-full rounded-xl border border-[#EDEDED] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-[#0A0A0A]"
                    >
                      Shipping Address
                    </label>
                    <input
                      id="checkout-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="240 Mercer St, New York, NY"
                      className="mt-1 w-full rounded-xl border border-[#EDEDED] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 w-full rounded-full bg-[#FDE800] py-3.5 text-sm font-bold text-[#0A0A0A] transition-transform hover:bg-[#f2de00] active:scale-[0.98]"
                  >
                    Order Now · {formatPKR(subtotal)}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
