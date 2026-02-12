import FadeIn from './FadeIn';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg">
        <img src="https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=1600&q=80" alt="Professional workshop with tools" />
      </div>
      <div className="hero__overlay" />
      <div className="hero__content">
        <FadeIn>
          <div className="hero__tagline">Since 1947</div>
        </FadeIn>
        <FadeIn delay={1}>
          <h1 className="hero__title">Built for Those<br />Who Build</h1>
        </FadeIn>
        <FadeIn delay={2}>
          <p className="hero__subtitle">Professional-grade tools engineered for precision, durability, and performance.</p>
        </FadeIn>
        <FadeIn delay={3}>
          <div className="hero__cta">
            <a href="#products" className="btn btn-primary">Shop Our Collection</a>
          </div>
        </FadeIn>
      </div>
      <div className="hero__geometric" />
    </section>
  );
}
