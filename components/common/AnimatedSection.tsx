import { type HTMLAttributes, type ReactNode } from "react";

interface AnimatedSectionProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Kept for API compatibility; sections no longer animate in on scroll. */
  delay?: number;
}

/**
 * Section wrapper. Content used to fade in on scroll, which left whole sections
 * invisible until an IntersectionObserver fired (and for crawlers / reduced-motion users).
 * Sections now render immediately; motion is reserved for the hero and for user actions.
 */
const AnimatedSection = ({ children, delay: _delay, ...props }: AnimatedSectionProps) => (
  <div {...props}>{children}</div>
);

export default AnimatedSection;
