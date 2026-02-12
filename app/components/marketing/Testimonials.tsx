import FadeIn from './FadeIn';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  return (
    <section className="testimonials section-padding pattern-stripes" id="support">
      <div className="container">
        <FadeIn>
          <div className="section-heading">
            <h2>What Pros Say</h2>
            <p>Trusted by contractors, engineers, and tradespeople across the country.</p>
          </div>
        </FadeIn>
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i + 1}>
              <div className="testimonial-card">
                <div className="testimonial-card__stars">
                  {'★'.repeat(t.stars)}
                </div>
                <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="testimonial-card__author">
                  <img className="testimonial-card__avatar" src={t.avatar} alt={t.name} loading="lazy" />
                  <div>
                    <div className="testimonial-card__name">{t.name}</div>
                    <div className="testimonial-card__role">{t.role}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
