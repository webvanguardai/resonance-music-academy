'use client';

import { motion } from 'framer-motion';

const plans = [
  {
    name: 'Trial',
    price: 'FREE',
    period: 'First lesson',
    description: 'Try any instrument with zero commitment',
    features: [
      '1 free introductory lesson (45 min)',
      'Assessment of skill level',
      'Personalized learning plan',
      'No payment required',
    ],
    cta: 'Book Free Trial',
    featured: false,
  },
  {
    name: 'Monthly',
    price: 'AED 650',
    period: '/month',
    description: 'Perfect for consistent weekly progress',
    features: [
      '4 lessons per month (45 min each)',
      'One-on-one instruction',
      'Practice materials included',
      'Progress reports',
      'Recital opportunities',
    ],
    cta: 'Get Started',
    featured: true,
  },
  {
    name: 'Intensive',
    price: 'AED 1,200',
    period: '/month',
    description: 'Accelerated learning for dedicated musicians',
    features: [
      '8 lessons per month (60 min each)',
      'One-on-one instruction',
      'Music theory workshops',
      'Exam preparation (ABRSM/Trinity)',
      'Priority scheduling',
      'Performance coaching',
    ],
    cta: 'Go Intensive',
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            Plans
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4 mb-6">
            Simple, Transparent <span className="text-gold italic">Pricing</span>
          </h2>
          <p className="text-navy/60 text-lg max-w-2xl mx-auto">
            Start with a free trial. No contracts, no hidden fees.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.featured
                  ? 'bg-navy text-cream shadow-2xl shadow-navy/20 scale-[1.02] border-2 border-gold/30'
                  : 'bg-white border border-navy/10'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold text-navy text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className={`font-heading text-2xl font-bold mb-2 ${plan.featured ? 'text-cream' : 'text-navy'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm ${plan.featured ? 'text-cream/60' : 'text-navy/60'}`}>
                  {plan.description}
                </p>
              </div>

              <div className="mb-8">
                <span className={`font-heading text-4xl font-bold ${plan.featured ? 'text-gold' : 'text-navy'}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? 'text-cream/60' : 'text-navy/60'}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="mt-0.5 flex-shrink-0"
                    >
                      <circle cx="8" cy="8" r="8" fill={plan.featured ? '#E8C547' : '#E8C547'} fillOpacity="0.2" />
                      <path d="M5 8l2 2 4-4" stroke="#E8C547" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className={`text-sm ${plan.featured ? 'text-cream/80' : 'text-navy/70'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-semibold py-3.5 rounded-full transition-all hover:-translate-y-0.5 ${
                  plan.featured
                    ? 'bg-gold text-navy hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20'
                    : 'bg-navy text-cream hover:bg-navy-light'
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
