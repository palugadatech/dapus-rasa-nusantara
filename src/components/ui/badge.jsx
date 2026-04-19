import * as React from "react";
import { cn } from "../../lib/utils";

const Badge = ({ className, variant = "primary", ...props }) => {
  const variants = {
    primary: "bg-brick-100 text-brick-700",
    secondary: "bg-cocoa-100 text-cocoa-700",
    outline: "border border-cocoa-200 text-cocoa-600",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wider transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};

export { Badge };
