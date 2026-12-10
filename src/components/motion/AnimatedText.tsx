"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ElementType } from "react";
import { cn } from "@/lib/utils";

type AnimatedTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  immediate?: boolean;
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function AnimatedText({
  text,
  as: Tag = "span",
  className,
  by = "word",
  delay = 0,
  stagger,
  immediate = true,
}: AnimatedTextProps) {
  const reduce = useReducedMotion();
  const units =
    by === "char"
      ? Array.from(text)
      : text.split(/(\s+)/).filter((part) => part.length > 0);
  const step = stagger ?? (by === "char" ? 0.028 : 0.055);

  let pieceIndex = 0;

  return (
    <Tag className={cn("inline-block", className)} aria-label={text}>
      <span className="inline" aria-hidden="true">
        {units.map((unit, index) => {
          if (/^\s+$/.test(unit)) {
            return <span key={`space-${index}`}>{unit}</span>;
          }

          const d = delay + pieceIndex++ * step;

          return (
            <span
              key={`${unit}-${index}`}
              className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]"
            >
              <motion.span
                className="inline-block will-change-transform"
                initial={reduce ? false : { y: "115%", opacity: 0, rotate: 3 }}
                {...(immediate
                  ? {
                      animate: { y: "0%", opacity: 1, rotate: 0 },
                    }
                  : {
                      whileInView: { y: "0%", opacity: 1, rotate: 0 },
                      viewport: { once: true, margin: "0px 0px -10% 0px" },
                    })}
                transition={{
                  duration: reduce ? 0 : 0.85,
                  delay: reduce ? 0 : d,
                  ease: EASE,
                }}
              >
                {unit}
              </motion.span>
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
