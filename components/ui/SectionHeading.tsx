'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { type ReactNode } from 'react';

type SectionHeadingProps = {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  level?: 'h1' | 'h2';
};

export function SectionHeading({
  icon,
  title,
  subtitle,
  align = 'left',
  level = 'h2',
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();
  const HeadingTag = level;

  return (
    <div
      className={`mb-10 flex flex-col ${align === 'center' ? 'items-center text-center' : 'items-start'}`}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px 0px' }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
        className="flex items-center gap-2"
      >
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-google-border bg-card text-google-blue shadow-google-sm">
            {icon}
          </span>
        )}
        <HeadingTag className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          {title}
        </HeadingTag>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px 0px' }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.1,
          }}
          className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: '-50px 0px' }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, delay: shouldReduceMotion ? 0 : 0.2 }}
        className="mt-4 h-1 w-20 origin-left rounded-full bg-google-blue"
      />
    </div>
  );
}
