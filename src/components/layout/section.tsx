import { ReactNode, forwardRef } from "react";

import { cn } from "@/lib/utils";

interface SectionProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  background?:
    "transparent" | "muted" | "white" | "primary" | "soft" | "subtle" | "dark" | "secondary";
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    { children, className, containerClassName, id, padding = "lg", background = "transparent" },
    ref
  ) => {
    const paddingClasses = {
      none: "",
      sm: "py-4 sm:py-6 md:py-8 lg:py-12",
      md: "py-6 sm:py-8 md:py-12 lg:py-16",
      lg: "py-8 sm:py-12 md:py-16 lg:py-20",
      xl: "py-10 sm:py-16 md:py-20 lg:py-24",
    };

    const backgroundClasses = {
      transparent: "",
      muted: "bg-[#FAF9F6]",
      primary: "bg-primary-50",
      secondary: "bg-blue-50",
      white: "bg-white",
      soft: "bg-[#FAF9F6]",
      subtle: "bg-[#F3F1EC]",
      dark: "bg-[#202020] text-white",
    };

    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          "w-full max-w-full overflow-hidden",
          paddingClasses[padding],
          backgroundClasses[background],
          className
        )}
      >
        <div
          className={cn(
            "container mx-auto w-full max-w-full px-2 sm:px-3 md:px-4 lg:px-6 xl:px-8",
            containerClassName
          )}
        >
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";
