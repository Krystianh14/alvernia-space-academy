export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <picture className="hero-picture">
        <source
          media="(max-width: 700px)"
          srcSet="/images/hero/academy-winter-mobile.webp"
        />
        {/* Art-directed local WebP variants are already optimized. */}
        <img
          src="/images/hero/academy-winter-desktop.webp"
          width="1600"
          height="900"
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="hero-atmosphere" />
      <div className="hero-horizon" />
      <div className="hero-stars" />
    </div>
  );
}
