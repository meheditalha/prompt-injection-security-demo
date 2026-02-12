export interface Testimonial {
  stars: number;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  { stars: 5, quote: "The PowerDrill Pro changed my workflow completely. Best drill I've owned in 20 years of contracting.", name: 'Marcus R.', role: 'General Contractor', avatar: 'https://i.pravatar.cc/80?img=12' },
  { stars: 5, quote: 'Outstanding quality at a fair price. The Precision Toolkit is built to last generations.', name: 'Sarah K.', role: 'Mechanical Engineer', avatar: 'https://i.pravatar.cc/80?img=32' },
  { stars: 5, quote: 'Customer support was incredible. They replaced my gloves same-day, no questions asked.', name: 'James T.', role: 'Electrician', avatar: 'https://i.pravatar.cc/80?img=53' },
];
