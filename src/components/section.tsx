import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  bordered?: boolean;
  bleed?: boolean;
  containerClassName?: string;
}

export function Section({
  children,
  className,
  containerClassName,
  bordered = false,
  bleed = false,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "pt-14 pb-16 md:pt-20 md:pb-24 relative",
        bordered && "border-b border-border",
        className
      )}
      {...props}
    >
      <div className={cn("page-container", !bleed && "page-gutter", containerClassName)}>
        {children}
      </div>
    </section>
  );
}
