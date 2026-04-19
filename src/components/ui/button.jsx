import * as React from "react";
import { cn } from "../../lib/utils";

const Button = React.forwardRef(({ className, variant = "primary", size = "md", ...props }, ref) => {
  const variants = {
    primary: "bg-brick-600 text-cream hover:bg-brick-700 shadow-soft",
    secondary: "bg-cream text-brick-700 hover:bg-brick-50 shadow-soft",
    outline: "border border-cocoa-300 text-cocoa-700 hover:border-brick-600 hover:text-brick-600",
    ghost: "text-cocoa-700 hover:text-brick-600",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <a
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
});

Button.displayName = "Button";

export { Button };
