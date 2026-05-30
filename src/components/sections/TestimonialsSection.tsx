import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { Testimonial } from '../../types';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent(c => (c + 1) % testimonials.length);

  return (
    <section className="py-28 px-6 bg-[#0A0A12]" aria-labelledby="testimonials-heading">
      <div className="max-w-4xl mx-auto text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-[#C5A23E] font-mono">Social Proof</span>
          <h2 id="testimonials-heading" className="font-display text-4xl md:text-5xl font-bold text-[#E8E6E3] mt-4 mb-16">
            What Members Say
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-10 md:p-14 relative"
            >
              {/* Quote icon */}
              <Quote
                size={32}
                className="text-[#C5A23E] opacity-30 absolute top-8 left-8"
                aria-hidden="true"
              />

              {/* Quote text */}
              <blockquote className="text-[#E8E6E3] text-lg md:text-xl leading-relaxed mb-8 italic font-light">
                "{testimonials[current].quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-10 h-10 rounded-full border border-[rgba(197,162,62,0.3)] bg-[rgba(197,162,62,0.08)] flex items-center justify-center">
                  <span className="text-[#C5A23E] text-xs font-bold">
                    {testimonials[current].persona.charAt(0)}
                  </span>
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-[#E8E6E3]">
                    {testimonials[current].persona}
                  </div>
                  <div className="text-xs text-[#3A3A4A] font-mono">
                    {testimonials[current].location}
                  </div>
                </div>
              </div>

              {/* Gold accent line */}
              <div className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[rgba(197,162,62,0.3)] to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-[#1F1F2E] flex items-center justify-center text-[#6B6B7B] hover:border-[rgba(197,162,62,0.3)] hover:text-[#C5A23E] transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${i === current ? 'bg-[#C5A23E] w-4' : 'bg-[#1F1F2E]'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-[#1F1F2E] flex items-center justify-center text-[#6B6B7B] hover:border-[rgba(197,162,62,0.3)] hover:text-[#C5A23E] transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* All testimonials grid (desktop) */}
        <div className="hidden md:grid grid-cols-3 gap-4 mt-12">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-lg border border-[#1F1F2E] bg-[#0A0A12] text-left hover:border-[rgba(197,162,62,0.15)] transition-all duration-300"
            >
              <p className="text-[#6B6B7B] text-sm leading-relaxed mb-4 italic">
                "{t.quote.substring(0, 120)}..."
              </p>
              <div className="text-xs text-[#3A3A4A] font-mono">
                {t.persona} — {t.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
