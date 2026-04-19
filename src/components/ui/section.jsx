import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

const Section = React.forwardRef(({ className, children, id, ...props }, ref) => {
  return (
    <section
      ref={ref}
      id={id}
      className={cn("mx-auto w-full max-w-6xl px-6 py-16 md:py-24", className)}
      {...props}
    >
      {children}
    </section>
  );
});

Section.displayName = "Section";

const FadeIn = ({ children, delay = 0, className }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export { Section, FadeIn };
