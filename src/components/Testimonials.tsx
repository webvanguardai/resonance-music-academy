'use client';

import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "My daughter started piano at Resonance two years ago. She just passed her ABRSM Grade 5 with distinction. The teachers here don't just teach — they inspire.",
    name: 'Sarah Al-Maktoum',
    role: 'Parent of piano student',
    stars: 5,
  },
  {
    quote: "I picked up guitar at 35 thinking it was too late. Marco proved me wrong in the first lesson. Six months in, I'm playing songs I never thought possible.",
    name: 'James Richardson',
    role: 'Adult learner, Guitar',
    stars: 5,
  },
  {
    quote: "The music theory classes completely changed how I compose. Resonance gave me the framework to turn my ideas into real, structured pieces.",
    name: 'Fatima Al-Rashid',
    role: 'Vocals & Composition student',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-navy relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mt-4 mb-6">
            What Our <span className="text-gold italic">Students</span> Say
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-navy-light/50 border border-gold/10 rounded-2xl p-8 relative"
            >
              {/* Quote mark */}
              <div className="text-gold/20 text-7xl font-heading absolute top-4 right-6">&ldquo;</div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, si) => (
                  <svg key={si} width="16" height="16" viewBox="0 0 16 16" fill="#E8C547">
                    <path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z" />
                  </svg>
                ))}
              </div>

              <p className="text-cream/80 leading-relaxed mb-6 relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div>
                <div className="font-heading text-lg font-bold text-cream">
                  {t.name}
                </div>
                <div className="text-gold/70 text-sm">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
