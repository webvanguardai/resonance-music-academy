'use client';

import { motion } from 'framer-motion';

const courses = [
  {
    name: 'Piano',
    description: 'Classical technique to contemporary styles. Build a foundation that lasts a lifetime.',
    icon: '🎹',
    accent: 'from-gold/20 to-transparent',
  },
  {
    name: 'Guitar',
    description: 'Acoustic, electric, classical. From first chords to advanced fingerpicking and beyond.',
    icon: '🎸',
    accent: 'from-amber-500/20 to-transparent',
  },
  {
    name: 'Violin',
    description: 'Suzuki and classical methods. Develop tone, technique, and musical expression.',
    icon: '🎻',
    accent: 'from-rose-500/20 to-transparent',
  },
  {
    name: 'Vocals',
    description: 'Breath control, range expansion, performance confidence. Find your true voice.',
    icon: '🎤',
    accent: 'from-purple-500/20 to-transparent',
  },
  {
    name: 'Drums',
    description: 'Rhythm fundamentals, coordination, and groove. Feel the beat, own the stage.',
    icon: '🥁',
    accent: 'from-red-500/20 to-transparent',
  },
  {
    name: 'Music Theory',
    description: 'Composition, harmony, sight-reading. Understand the language behind every note.',
    icon: '🎼',
    accent: 'from-blue-500/20 to-transparent',
  },
];

export default function Courses() {
  return (
    <section id="courses" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            What We Teach
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4 mb-6">
            Instruments & Courses
          </h2>
          <p className="text-navy/60 text-lg max-w-2xl mx-auto">
            Six pathways to musical excellence. Each taught by specialists who perform,
            compose, and inspire.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-navy/5 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${course.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative">
                <div className="text-5xl mb-6">{course.icon}</div>
                <h3 className="font-heading text-2xl font-bold text-navy mb-3">
                  {course.name}
                </h3>
                <p className="text-navy/60 leading-relaxed">
                  {course.description}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-gold font-medium mt-6 group-hover:gap-3 transition-all"
                >
                  Learn more
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
