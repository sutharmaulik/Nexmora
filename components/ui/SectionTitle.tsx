"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  centered?: boolean;
}

export function SectionTitle({ title, subtitle, eyebrow, centered = true }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`mb-10 md:mb-12 ${centered ? "text-center" : ""}`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl font-bold md:text-4xl lg:text-[2.75rem]">{title}</h2>
      {subtitle && (
        <p className={`mt-3 max-w-2xl text-gray-400 ${centered ? "mx-auto" : ""}`}>{subtitle}</p>
      )}
      <div className={`mt-5 h-1 w-14 bg-[#5aa2ff] ${centered ? "mx-auto" : ""}`} />
    </motion.div>
  );
}
