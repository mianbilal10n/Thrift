import React from "react";

export default function Hero() {
  const scrollToShop = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#0A0A0A]">
      {/* Poster: aspect ratio 704:980, full width on mobile, centered on larger screens */}
      <div
        className="relative mx-auto w-full max-w-[600px]"
        style={{
          aspectRatio: "704 / 980",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)",
        }}
      >
        <img
          src="/hero-poster.png"
          alt="Thrift Kicks: pre-loved, premium quality sneakers. Black and white low-top sneakers leaning on a dark concrete wall."
          className="absolute inset-0 h-full w-full select-none object-cover"
          draggable={false}
          fetchPriority="high"
        />

        {/* SEO / screen-reader text (invisible) */}
        <h1 className="sr-only">Thrift Kicks</h1>
        <p className="sr-only">
          Pre-loved, premium quality. Step into style with iconic sneakers,
          pre-loved and full of character. Trusted Quality. Sustainable Choice.
          Timeless Style.
        </p>

        {/* Invisible clickable area over the baked-in "Shop Now" button */}
        <a
          href="#shop"
          onClick={scrollToShop}
          aria-label="Shop Now"
          className="absolute rounded-full transition active:scale-95"
          style={{ left: "5.7%", top: "49.4%", width: "27.4%", height: "5.9%" }}
        />
      </div>
    </section>
  );
}
