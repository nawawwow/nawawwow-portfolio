'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';

type SectionHeadingProps = {
  icon?: ReactNode;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  level?: 'h1' | 'h2';
};

export function SectionHeading({
  icon,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  level = 'h2',
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const HeadingTag = level;

  return (
    <div
      className={`mb-10 flex flex-col sm:mb-12 ${
        align === 'center' ? 'items-center text-center' : 'items-start'
      }`}
    >
      {(eyebrow || icon) && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px 0px' }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
          className="workspace-chip mb-3"
        >
          {icon}
          <span>{eyebrow || title}</span>
        </motion.div>
      )}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px 0px' }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
      >
        <HeadingTag className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </HeadingTag>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px 0px' }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.4,
            delay: shouldReduceMotion ? 0 : 0.06,
          }}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
