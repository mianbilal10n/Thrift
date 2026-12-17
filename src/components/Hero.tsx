import React from "react";

export default function Hero() {
  const scrollToShop = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#0A0A0A]">
      {/* Poster: 2:3 ratio, full width on mobile, centered on larger screens */}
      <div
        className="relative mx-auto aspect-[2/3] w-full max-w-[560px]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
      >
        <img
          src="/hero-poster.png"
          alt="Reimagined Comfort: a man in a black hoodie leaning on a giant brown suede sneaker. Flash Drop 25% on our all new arrivals."
          className="absolute inset-0 h-full w-full select-none object-cover"
          draggable={false}
          fetchPriority="high"
        />

        {/* SEO / screen-reader text (invisible) */}
        <h1 className="sr-only">Reimagined Comfort</h1>
        <p className="sr-only">
          Built for Every Move, Every Outfit. And Every Move Looks Up And Shows Vibe.
          Flash Drop 25%. Our All New Arrival. 4.8/5 From 12,000+ Customers.
        </p>

        {/* Invisible clickable areas over the baked-in pills */}
        <a
          href="#shop"
          onClick={scrollToShop}
          aria-label="Shop Comfort"
          className="absolute rounded-full transition active:scale-95"
          style={{ left: "6.8%", top: "32.5%", width: "17.6%", height: "4.9%" }}
        />
        <a
          href="#shop"
          onClick={scrollToShop}
          aria-label="Shop Style"
          className="absolute rounded-full transition active:scale-95"
          style={{ left: "25.9%", top: "32.5%", width: "15.8%", height: "4.9%" }}
        />
        <a
          href="#shop"
          onClick={scrollToShop}
          aria-label="Shop Trendy"
          className="absolute rounded-full transition active:scale-95"
          style={{ left: "43.1%", top: "32.5%", width: "15.8%", height: "4.9%" }}
        />

        {/* Scroll To Explore */}
        <a
          href="#shop"
          onClick={scrollToShop}
          aria-label="Scroll to explore"
          className="absolute rounded-full transition active:scale-95"
          style={{ left: "72%", top: "88.5%", width: "23%", height: "9%" }}
        />
      </div>
    </section>
  );
}
