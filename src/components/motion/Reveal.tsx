"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  immediate = false,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, y }}
      {...(immediate
        ? {
            animate: reduce ? undefined : { opacity: 1, y: 0 },
          }
        : {
            whileInView: reduce ? undefined : { opacity: 1, y: 0 },
            viewport: { once: true, margin: "0px 0px -8% 0px" },
          })}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
