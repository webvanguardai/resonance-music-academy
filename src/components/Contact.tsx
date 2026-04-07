'use client';

import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-navy relative overflow-hidden">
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
            Get In Touch
          </span>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mt-4 mb-6">
            Book Your <span className="text-gold italic">Lesson</span>
          </h2>
          <p className="text-cream/60 text-lg max-w-2xl mx-auto">
            Fill out the form below or reach out on WhatsApp. We&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form
              action="https://formspree.io/f/xpwzgkqd"
              method="POST"
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-cream/60 text-sm mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full bg-navy-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-cream/60 text-sm mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full bg-navy-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-cream/60 text-sm mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full bg-navy-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="+971 XX XXX XXXX"
                  />
                </div>
                <div>
                  <label htmlFor="instrument" className="block text-cream/60 text-sm mb-2">
                    Instrument of Interest
                  </label>
                  <select
                    id="instrument"
                    name="instrument"
                    className="w-full bg-navy-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream focus:border-gold/50 focus:outline-none transition-colors"
                  >
                    <option value="">Select an instrument</option>
                    <option value="Piano">Piano</option>
                    <option value="Guitar">Guitar</option>
                    <option value="Violin">Violin</option>
                    <option value="Vocals">Vocals</option>
                    <option value="Drums">Drums</option>
                    <option value="Music Theory">Music Theory</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-cream/60 text-sm mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full bg-navy-light/50 border border-gold/10 rounded-xl px-4 py-3 text-cream placeholder:text-cream/30 focus:border-gold/50 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your musical goals..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gold text-navy font-semibold py-4 rounded-full text-lg hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20 hover:-translate-y-0.5"
              >
                Send Message
              </button>
            </form>

            {/* WhatsApp Alternative */}
            <div className="mt-6 text-center">
              <span className="text-cream/40 text-sm">or reach us directly</span>
              <a
                href="https://wa.me/971585324519?text=Hi%20Resonance!%20I'd%20like%20to%20book%20a%20lesson."
                target="_blank"
                rel="noopener noreferrer"
                className="block mt-3 border border-green-500/30 text-green-400 font-medium py-3 rounded-full hover:bg-green-500/10 transition-all"
              >
                💬 Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="rounded-2xl overflow-hidden border border-gold/10 h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3613.168!2d55.1713!3d25.0757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b5402cb7b2b%3A0xf0c44c8750854b84!2sJumeirah%20Lake%20Towers!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Resonance Music Academy - JLT, Dubai"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-navy-light/50 border border-gold/10 rounded-xl p-5">
                <div className="text-gold text-lg mb-1">📍 Location</div>
                <div className="text-cream/70 text-sm">
                  Suite 1204, Cluster Y<br />
                  Jumeirah Lake Towers<br />
                  Dubai, UAE
                </div>
              </div>
              <div className="bg-navy-light/50 border border-gold/10 rounded-xl p-5">
                <div className="text-gold text-lg mb-1">🕐 Hours</div>
                <div className="text-cream/70 text-sm">
                  Mon – Sat: 9:00 AM – 9:00 PM<br />
                  Sun: 10:00 AM – 6:00 PM
                </div>
              </div>
              <div className="bg-navy-light/50 border border-gold/10 rounded-xl p-5">
                <div className="text-gold text-lg mb-1">📞 Call / WhatsApp</div>
                <div className="text-cream/70 text-sm">
                  <a href="tel:+971585324519" className="hover:text-gold transition-colors">
                    +971 58 532 4519
                  </a>
                </div>
              </div>
              <div className="bg-navy-light/50 border border-gold/10 rounded-xl p-5">
                <div className="text-gold text-lg mb-1">✉️ Email</div>
                <div className="text-cream/70 text-sm">
                  <a href="mailto:hello@resonancemusic.ae" className="hover:text-gold transition-colors">
                    hello@resonancemusic.ae
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
