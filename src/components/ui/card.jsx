import * as React from "react";
import { cn } from "../../lib/utils";

const Card = ({ className, children, ...props }) => (
  <div
    className={cn(
      "rounded-[24px] border border-cocoa-200 bg-white shadow-card overflow-hidden",
      className
    )}
    {...props}
  >
    {children}
  </div>
);

const CardHeader = ({ className, children, ...props }) => (
  <div className={cn("px-6 py-4", className)} {...props}>
    {children}
  </div>
);

const CardContent = ({ className, children, ...props }) => (
  <div className={cn("px-6 pb-6", className)} {...props}>
    {children}
  </div>
);

const CardFooter = ({ className, children, ...props }) => (
  <div className={cn("px-6 py-4 border-t border-cocoa-50", className)} {...props}>
    {children}
  </div>
);

export { Card, CardHeader, CardContent, CardFooter };
