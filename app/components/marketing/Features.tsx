import FadeIn from './FadeIn';

const features = [
  {
    title: 'Engineered Precision',
    desc: 'Every tool is machined to tolerances measured in thousandths of an inch.',
    icon: <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />,
  },
  {
    title: 'Lifetime Warranty',
    desc: 'We stand behind every product with our no-questions-asked lifetime guarantee.',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: 'Free Shipping',
    desc: 'Free ground shipping on all orders over $75. Express options available.',
    icon: (
      <>
        <rect x="1" y="3" width="15" height="13" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </>
    ),
  },
];

export default function Features() {
  return (
    <section className="features section-padding" id="about">
      <div className="container">
        <FadeIn>
          <div className="section-heading">
            <h2>Why Acme</h2>
            <p>Three pillars that set our tools apart from everything else on the shelf.</p>
          </div>
        </FadeIn>
        <div className="features__grid">
          {features.map((f, i) => (
            <FadeIn key={f.title} delay={i + 1}>
              <div className="feature-card">
                <div className="feature-card__icon">
                  <svg viewBox="0 0 24 24">{f.icon}</svg>
                </div>
                <h3 className="feature-card__title">{f.title}</h3>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
