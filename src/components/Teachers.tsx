'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const teachers = [
  {
    name: 'Elena Petrov',
    instrument: 'Piano & Music Theory',
    bio: 'Royal Academy of Music graduate with 12 years of performance and teaching experience. Specializes in classical and jazz piano.',
    image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&q=80',
  },
  {
    name: 'Marco Alvarez',
    instrument: 'Guitar & Composition',
    bio: 'Berklee College of Music alumnus. Session guitarist who has toured internationally. Teaches acoustic, electric, and classical guitar.',
    image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&q=80',
  },
  {
    name: 'Amira Hassan',
    instrument: 'Violin & Strings',
    bio: 'Former first violinist with the Cairo Symphony Orchestra. Suzuki-certified with a passion for nurturing young talent.',
    image: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&q=80',
  },
];

export default function Teachers() {
  return (
    <section id="teachers" className="py-24 md:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-medium tracking-[0.3em] uppercase">
            Meet the Team
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-navy mt-4 mb-6">
            Our <span className="text-gold italic">Teachers</span>
          </h2>
          <p className="text-navy/60 text-lg max-w-2xl mx-auto">
            World-class musicians who are equally passionate about performing and teaching.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teachers.map((teacher, i) => (
            <motion.div
              key={teacher.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group"
            >
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-6">
                <Image
                  src={teacher.image}
                  alt={teacher.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-gold/90 text-navy text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    {teacher.instrument}
                  </span>
                </div>
              </div>
              <h3 className="font-heading text-2xl font-bold text-navy mb-2">
                {teacher.name}
              </h3>
              <p className="text-navy/60 leading-relaxed text-sm">
                {teacher.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
