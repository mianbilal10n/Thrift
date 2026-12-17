import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
} from 'lucide-react';
import {
  formatPKR,
  getWhatsAppOrderUrl,
  Product,
  PRODUCTS,
} from '../data/thriftKicksData';

interface SneakerWheelShowcaseProps {
  onAddToCart: (product: Product, size: number) => void;
}

const SHOE_SIZES = [40, 41, 42, 43, 44, 45, 46];

const CUTOUT_IMAGE_BY_ID: Record<string, string> = {
  'cream-low-top': '/src/assets/images/cutout_1_cream_low.png',
  'panda-high-top': '/src/assets/images/cutout_2_panda_high.png',
  'reebok-flexileux-25': '/src/assets/images/cutout_3_reebok.png',
  'airmax-25': '/src/assets/images/cutout_4_airmax.png',
  'brightex-300': '/src/assets/images/cutout_5_brightex.png',
  'omini-9': '/src/assets/images/cutout_6_omini9.png',
  'air-x': '/src/assets/images/cutout_7_airx.png',
  'north-face': '/src/assets/images/cutout_8_northface.png',
};

const getCutoutSrc = (shoe: Product) => CUTOUT_IMAGE_BY_ID[shoe.id] ?? shoe.image;

export const SneakerWheelShowcase: React.FC<SneakerWheelShowcaseProps> = ({
  onAddToCart,
}) => {
  const total = PRODUCTS.length;

  // Continuous float position along the circular shoe wheel for fluid dragging
  const [targetPos, setTargetPos] = useState(0);
  const [visualPos, setVisualPos] = useState(0);
  const [viewMode, setViewMode] = useState<'wheel' | 'detail'>('wheel');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [addState, setAddState] = useState<'idle' | 'loading' | 'added'>('idle');
  const [stageWidth, setStageWidth] = useState(1200);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartPosRef = useRef(0);
  const didDragRef = useRef(false);
  const targetPosRef = useRef(0);
  const visualPosRef = useRef(0);

  targetPosRef.current = targetPos;

  // Track responsive stage width so the orbital arc scales cleanly on mobile/tablet/desktop
  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Smooth RAF spring interpolation for buttery wheel glide
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const diff = targetPosRef.current - visualPosRef.current;
      if (Math.abs(diff) > 0.0008) {
        visualPosRef.current += diff * 0.16;
        setVisualPos(visualPosRef.current);
      } else if (visualPosRef.current !== targetPosRef.current) {
        visualPosRef.current = targetPosRef.current;
        setVisualPos(visualPosRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const wrapIndex = (idx: number) => ((idx % total) + total) % total;
  const activeIndex = wrapIndex(Math.round(targetPos));
  const activeProduct = PRODUCTS[activeIndex];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    didDragRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartPosRef.current = targetPosRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) {
      didDragRef.current = true;
    }
    const pixelsPerShoe = stageWidth < 640 ? 115 : 165;
    setTargetPos(dragStartPosRef.current - dx / pixelsPerShoe);
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const snapped = Math.round(targetPosRef.current);
    setTargetPos(snapped);
    setSelectedSize(null);
    setAddState('idle');
  };

  const jumpToIndex = (targetIdx: number) => {
    const currentRounded = Math.round(targetPosRef.current);
    const currentWrapped = wrapIndex(currentRounded);
    let delta = targetIdx - currentWrapped;
    if (delta > total / 2) delta -= total;
    if (delta < -total / 2) delta += total;
    setTargetPos(currentRounded + delta);
    setSelectedSize(null);
    setAddState('idle');
  };

  const stepDetail = (delta: number) => {
    setTargetPos((prev) => Math.round(prev) + delta);
    setSelectedSize(null);
    setAddState('idle');
  };

  const handleAddToBag = () => {
    if (!selectedSize || addState !== 'idle') return;
    setAddState('loading');
    window.setTimeout(() => {
      onAddToCart(activeProduct, selectedSize);
      setAddState('added');
      window.setTimeout(() => {
        setAddState('idle');
      }, 1300);
    }, 340);
  };

  // Signed continuous offset from current visualPos
  const getContinuousOffset = (idx: number) => {
    const center = wrapIndex(Math.round(visualPos));
    const frac = visualPos - Math.round(visualPos);
    let diff = idx - center - frac;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const arcScale = stageWidth < 640 ? 0.64 : stageWidth < 1024 ? 0.84 : 1;

  return (
    <section
      ref={stageRef}
      aria-label="Interactive Sneaker Showcase"
      className="relative w-full overflow-hidden border-b border-[#E4E4E2] text-[#111111]"
      style={{
        background:
          'radial-gradient(circle at 52% 44%, #F9F9F8 0%, #EFEFEE 58%, #E4E4E2 100%)',
      }}
    >
      <div className="relative mx-auto flex min-h-[560px] max-w-[1320px] flex-col justify-between px-5 py-7 sm:min-h-[640px] sm:px-10 sm:py-9 lg:min-h-[690px] lg:px-14">
        {/* Top-Right Close Button (Detail Mode only) */}
        <div className="flex h-8 items-center justify-end">
          <AnimatePresence>
            {viewMode === 'detail' && (
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setViewMode('wheel')}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555B66] transition-colors hover:text-[#111111]"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'wheel' ? (
            /* ======================== WHEEL OVERVIEW MODE ======================== */
            <motion.div
              key="wheel-mode"
              initial={{ opacity: 0, filter: 'blur(12px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(14px)' }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-1 flex-col justify-between"
            >
              {/* Left Info Header: Model Name + Price + View details */}
              <div className="relative z-30 pt-2 sm:pt-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProduct.id}
                    initial={{ opacity: 0, y: 6, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -6, filter: 'blur(6px)' }}
                    transition={{ duration: 0.22 }}
                  >
                    <h2 className="text-3xl font-medium uppercase tracking-tight text-[#111111] sm:text-[42px] sm:leading-[1.05]">
                      {activeProduct.name}
                    </h2>
                    <p className="mt-1.5 text-sm font-normal text-[#555B66] tabular-nums sm:text-base">
                      {formatPKR(activeProduct.price)}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setViewMode('detail')}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#333333] transition-opacity hover:opacity-65"
                >
                  <span>View details</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>

              {/* Center Sweeping Diagonal 3D Sneaker Arc */}
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative -my-2 flex h-[270px] w-full cursor-grab items-center justify-center touch-pan-y select-none active:cursor-grabbing sm:h-[360px] lg:h-[400px]"
              >
                {PRODUCTS.map((shoe, idx) => {
                  const offset = getContinuousOffset(idx);
                  const absOffset = Math.abs(offset);
                  if (absOffset > 3.2) return null;

                  // Sweeping perspective curve: bottom-left (-1) -> center (0) -> receding top-right (+1, +2, +3)
                  let x = 0;
                  let y = 0;
                  if (offset >= 0) {
                    x = (offset * 320 - offset * offset * 8) * arcScale;
                    y = (-offset * 76 + offset * offset * 4) * arcScale;
                  } else {
                    const neg = Math.abs(offset);
                    x = (-neg * 285) * arcScale;
                    y = (neg * 108) * arcScale;
                  }

                  const scale =
                    offset >= 0
                      ? Math.max(0.24, Math.pow(0.62, offset))
                      : Math.max(0.32, Math.pow(0.56, Math.abs(offset)));

                  const opacity = Math.max(0, 1 - absOffset * 0.2);
                  const blurPx =
                    absOffset < 0.25 ? 0 : Math.min(2.2, absOffset * 0.55);

                  return (
                    <div
                      key={shoe.id}
                      onClick={() => {
                        if (didDragRef.current) return;
                        if (absOffset < 0.35) {
                          setViewMode('detail');
                        } else {
                          jumpToIndex(idx);
                        }
                      }}
                      style={{
                        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                        zIndex: Math.round(40 - absOffset * 8),
                        opacity,
                        filter: blurPx > 0.1 ? `blur(${blurPx}px)` : 'none',
                      }}
                      className="absolute flex w-[165px] cursor-pointer flex-col items-center will-change-transform sm:w-[255px] lg:w-[315px]"
                    >
                      <img
                        src={getCutoutSrc(shoe)}
                        alt={shoe.alt}
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Bottom Bar: Mini Preview Left | Knurled Drag Wheel Center | Size Grid Right */}
              <div className="relative z-30 grid grid-cols-1 items-end gap-5 pt-2 sm:grid-cols-12">
                {/* Bottom-Left: Active Sneaker Mini Card */}
                <div className="hidden items-center gap-2 sm:col-span-3 sm:flex">
                  <button
                    type="button"
                    onClick={() => setViewMode('detail')}
                    aria-label={`Inspect ${activeProduct.name}`}
                    className="h-12 w-16 overflow-hidden rounded-lg border border-black/10 bg-white/55 p-1 transition-transform hover:scale-105"
                  >
                    <img
                      src={getCutoutSrc(activeProduct)}
                      alt={activeProduct.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain"
                    />
                  </button>
                </div>

                {/* Bottom-Center: Tactile Knurled Silver Cylinder Wheel + DRAG THE WHEEL */}
                <div className="flex flex-col items-center gap-2 sm:col-span-6">
                  <div
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    role="slider"
                    aria-label="Drag the wheel to rotate sneakers"
                    aria-valuemin={1}
                    aria-valuemax={total}
                    aria-valuenow={activeIndex + 1}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'ArrowRight') stepDetail(1);
                      if (e.key === 'ArrowLeft') stepDetail(-1);
                    }}
                    className="relative flex h-4 w-48 cursor-grab items-center justify-center overflow-hidden rounded-full border border-black/20 bg-gradient-to-b from-[#FFFFFF] via-[#DCDCD9] to-[#B8B8B4] shadow-[inset_0_1px_2px_rgba(0,0,0,0.18),0_2px_6px_rgba(0,0,0,0.08)] touch-pan-y active:cursor-grabbing sm:w-56"
                  >
                    <div
                      className="flex items-center gap-2 will-change-transform"
                      style={{
                        transform: `translateX(${-((visualPos % 1) * 18)}px)`,
                      }}
                    >
                      {Array.from({ length: 28 }).map((_, i) => (
                        <span
                          key={i}
                          className={`block w-[1.25px] rounded-full ${
                            i % 2 === 0
                              ? 'h-3 bg-black/40'
                              : 'h-2 bg-black/20'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <span className="text-[9px] font-semibold tracking-[0.22em] text-[#666A73] uppercase">
                    Drag The Wheel
                  </span>
                </div>

                {/* Bottom-Right: Minimal EU Size Grid */}
                <div className="sm:col-span-3 sm:justify-self-end">
                  <div className="grid grid-cols-4 gap-1.5">
                    {SHOE_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => {
                          setSelectedSize(size);
                          setViewMode('detail');
                        }}
                        className="rounded-md border border-black/15 bg-white/55 px-2.5 py-1.5 text-[11px] font-medium text-[#111111] tabular-nums transition-colors hover:border-black/45 hover:bg-white active:scale-95"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ======================== DETAIL SPOTLIGHT MODE ======================== */
            <motion.div
              key="detail-mode"
              initial={{ opacity: 0, filter: 'blur(14px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(12px)' }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-1 flex-col justify-between"
            >
              <div className="my-auto grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                {/* Left: Crisp Isolated Sneaker */}
                <div className="flex flex-col items-center justify-center md:col-span-7">
                  <div className="relative flex h-[240px] w-full items-center justify-center sm:h-[340px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProduct.id}
                        initial={{ opacity: 0, filter: 'blur(14px)', scale: 0.96 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                        exit={{ opacity: 0, filter: 'blur(14px)', scale: 0.96 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="flex w-[220px] flex-col items-center sm:w-[320px] lg:w-[370px]"
                      >
                        <img
                          src={getCutoutSrc(activeProduct)}
                          alt={activeProduct.alt}
                          referrerPolicy="no-referrer"
                          className="h-auto w-full object-contain"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right: Title, Price, Shoe Size, Add To Bag, View Full Details */}
                <div className="flex flex-col items-start md:col-span-5 md:pl-6">
                  <h2 className="text-3xl font-medium uppercase tracking-tight text-[#111111] sm:text-4xl">
                    {activeProduct.name}
                  </h2>
                  <p className="mt-1.5 text-base font-normal text-[#444444] tabular-nums">
                    {formatPKR(activeProduct.price)}
                  </p>

                  <div className="mt-7 w-full">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#666A73]">
                      Shoe Size
                    </p>
                    <div className="mt-2 grid grid-cols-4 gap-2">
                      {SHOE_SIZES.map((size) => {
                        const isPicked = selectedSize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() => {
                              setSelectedSize(size);
                              setAddState('idle');
                            }}
                            className={`rounded-md border py-2 text-xs font-medium tabular-nums transition-all active:scale-95 ${
                              isPicked
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-black/15 bg-white/65 text-[#111111] hover:border-black/45 hover:bg-white'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Select a size / Order Now WhatsApp pill */}
                  {selectedSize ? (
                    <a
                      href={getWhatsAppOrderUrl({
                        name: activeProduct.name,
                        price: activeProduct.price,
                        category: activeProduct.category,
                        size: selectedSize,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleAddToBag}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] py-3.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-black active:scale-[0.98] sm:text-sm"
                    >
                      {addState === 'loading' ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : addState === 'added' ? (
                        <>
                          <Check
                            className="h-4 w-4 text-[#FDE800]"
                            aria-hidden="true"
                          />
                          <span>Order Now</span>
                        </>
                      ) : (
                        <span>Order Now</span>
                      )}
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#D6D6D3] py-3.5 text-xs font-semibold text-[#6E727B] sm:text-sm"
                    >
                      <span>Select a size</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setViewMode('wheel')}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#333333] transition-opacity hover:opacity-65"
                  >
                    <span>View full wheel</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Detail Mode Bottom Bar: Thumbnail Strip + Stepper */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {PRODUCTS.map((shoe, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={shoe.id}
                        type="button"
                        onClick={() => jumpToIndex(idx)}
                        aria-label={`Select ${shoe.name}`}
                        className={`h-10 w-12 shrink-0 overflow-hidden rounded-md border bg-white/70 p-1 transition-all ${
                          isActive
                            ? 'border-[#111111]'
                            : 'border-black/10 opacity-55 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={getCutoutSrc(shoe)}
                          alt={shoe.name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepDetail(-1)}
                    aria-label="Previous sneaker"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 bg-white/75 text-[#111111] hover:bg-white active:scale-95"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="min-w-12 text-center text-xs font-medium text-[#555B66] tabular-nums">
                    0{activeIndex + 1} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepDetail(1)}
                    aria-label="Next sneaker"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-black/15 bg-white/75 text-[#111111] hover:bg-white active:scale-95"
                  >
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
