/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  FEATURED_PRODUCT,
  FilterCategory,
  Product,
  PRODUCTS,
} from './data/thriftKicksData';
import { Navbar } from './components/Navbar';
import Hero from './components/Hero';
import { SneakerWheelShowcase } from './components/SneakerWheelShowcase';
import { ProductCatalog } from './components/ProductCatalog';
import { FeaturedSneaker } from './components/FeaturedSneaker';
import { Testimonials } from './components/Testimonials';
import { NextLevelDrop } from './components/NextLevelDrop';
import { BrandFooter } from './components/BrandFooter';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';

const CART_STORAGE_KEY = 'thrift_kicks_cart_v1';
const WISHLIST_STORAGE_KEY = 'thrift_kicks_wishlist_v1';

export default function App() {
  const [isOverHero, setIsOverHero] = useState(true);
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOverHero(entry.isIntersecting);
      },
      {
        rootMargin: '-64px 0px 0px 0px',
        threshold: 0,
      }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) return JSON.parse(saved) as string[];
    } catch {
      // ignore storage errors
    }
    return PRODUCTS.filter((p) => p.defaultLiked).map((p) => p.id);
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  const scrollToSection = (href: string) => {
    const id = href.replace(/^#/, '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addItemToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleAddProductToCart = (product: Product) => {
    addItemToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  const handleAddWheelToCart = (product: Product, size: number) => {
    addItemToCart({
      id: `${product.id}-eu-${size}`,
      name: `${product.name} (EU ${size})`,
      price: product.price,
      image: product.image,
      category: product.category,
    });
  };

  const handleAddFeaturedToCart = () => {
    addItemToCart({
      id: FEATURED_PRODUCT.id,
      name: FEATURED_PRODUCT.title,
      price: FEATURED_PRODUCT.price,
      image: FEATURED_PRODUCT.image,
      category: 'Featured Drop',
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-[#FAF8F5] text-[#0A0A0A]">
      {/* Section 1: Sticky Navbar */}
      <Navbar
        isOverHero={isOverHero}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onScrollTo={scrollToSection}
      />

      <main>
        {/* Section 2: Hero Poster */}
        <Hero />

        {/* Interactive 3D Sneaker Wheel Showcase */}
        <SneakerWheelShowcase onAddToCart={handleAddWheelToCart} />

        {/* Sections 4 & 5: "Your Everyday Style Upgrade" + Filters + Product Grid */}
        <ProductCatalog
          products={PRODUCTS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddProductToCart}
        />

        {/* Section 6: Featured Product Card ("Nike Air") */}
        <FeaturedSneaker onAddFeaturedToCart={handleAddFeaturedToCart} />

        {/* Section 7: Testimonials */}
        <Testimonials />

        {/* Section 9: "Your Next Level Kicks Just Dropped" */}
        <NextLevelDrop onShopDrop={() => scrollToSection('#shop')} />
      </main>

      {/* Section 10: Brand Footer */}
      <BrandFooter onScrollTo={scrollToSection} />

      {/* Interactive Cart Drawer & Demo Checkout Modal */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cartItems}
        onOrderSuccess={() => setCartItems([])}
      />
    </div>
  );
}
