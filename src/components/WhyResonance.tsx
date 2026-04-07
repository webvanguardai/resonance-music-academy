'use client';

import { motion } from 'framer-motion';

const stats = [
  { number: '500+', label: 'Students Trained', icon: '🎓' },
  { number: '15+', label: 'Expert Tutors', icon: '🎵' },
  { number: '8', label: 'Years in Dubai', icon: '🏛️' },
  { number: 'All Ages', label: 'Welcome', icon: '🤝' },
];

export default function WhyResonance() {
  return (
    <section className="py-24 md:py-32 bg-navy relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mt-4 mb-6">
            Why <span className="text-gold italic">Resonance</span>
          </h2>
          <p className="text-cream/60 text-lg max-w-2xl mx-auto">
            A decade of cultivating musical talent in the heart of Dubai.
            Our numbers speak for themselves.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="font-heading text-4xl md:text-5xl font-bold text-gold mb-2">
                {stat.number}
              </div>
              <div className="text-cream/60 text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 flex flex-wrap justify-center gap-8 text-cream/40 text-sm"
        >
          <span className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l2.5 5 5.5.8-4 3.9.9 5.3L8 12.5 3.1 15l.9-5.3-4-3.9L5.5 5z"/></svg>
            4.9/5 Google Rating
          </span>
          <span>|</span>
          <span>ABRSM & Trinity Exam Prep</span>
          <span>|</span>
          <span>KHDA Approved</span>
        </motion.div>
      </div>
    </section>
  );
}
