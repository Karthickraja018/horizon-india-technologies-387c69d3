"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

/**
 * TODO(client): Replace with real, attributable client quotes before launch.
 * Placeholder copy is illustrative only — do not ship without verified testimonials.
 */
const testimonials = [
  {
    quote:
      "Horizon India Technologies supplied and commissioned our Rockwell hardness testing line within the promised timeline. Their calibration turnaround has been consistently fast.",
    name: "Quality Manager",
    company: "Auto components manufacturer, Coimbatore",
  },
  {
    quote:
      "We rely on their NABL-accredited calibration for our in-house lab equipment. Documentation and traceability have always been audit-ready.",
    name: "Lab In-Charge",
    company: "Foundry & castings unit, Karur",
  },
  {
    quote:
      "Their engineers helped us choose the right UTM configuration for our test standards instead of just upselling the most expensive model.",
    name: "Plant Engineer",
    company: "Precision manufacturing unit, Tamil Nadu",
  },
];

const Testimonials = () => (
  <section className="bg-background">
    <div className="container mx-auto px-6 lg:px-12 py-16 md:py-24">
      <div className="max-w-2xl mb-12 md:mb-16">
        <span className="eyebrow text-hero-accent block mb-4">Client Feedback</span>
        <h2 className="h2 text-foreground">Trusted by manufacturing and QA teams across South India</h2>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="bg-card border border-border rounded-xl p-8 flex flex-col"
          >
            <Quote className="w-6 h-6 text-hero-accent/40 mb-4" />
            <blockquote className="text-sm text-foreground leading-relaxed flex-1 mb-6">
              "{t.quote}"
            </blockquote>
            <figcaption className="border-t border-border pt-4">
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.company}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
