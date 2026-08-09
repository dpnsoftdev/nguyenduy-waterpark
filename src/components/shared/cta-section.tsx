import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";

interface CTAButton {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
  iconDirection?: "left" | "right";
}

export type CTAGradientType =
  | "default"
  | "sky"
  | "mint"
  | "sage"
  | "lavender"
  | "peach"
  | "sunrise"
  | "rose"
  | "aqua"
  | "slate"
  | "sand"
  | "ice"
  | "cream";

interface CTASectionProps {
  title: string;
  description: string;
  buttons: CTAButton[];
  gradientType?: CTAGradientType;
  background?: "white" | "muted" | "transparent";
  className?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const gradientStyles: Record<
  CTAGradientType,
  {
    background: string;
    description: string;
    decoration: string;
  }
> = {
  default: {
    background: "from-green-50 to-blue-50",
    description: "text-slate-700",
    decoration: "",
  },

  sky: {
    background: "from-sky-50 to-blue-50",
    description: "text-slate-700",
    decoration: "bg-sky-900/5",
  },

  mint: {
    background: "from-emerald-50 to-cyan-50",
    description: "text-slate-700",
    decoration: "bg-emerald-900/5",
  },

  sage: {
    background: "from-green-50 to-lime-50",
    description: "text-slate-700",
    decoration: "bg-green-900/5",
  },

  lavender: {
    background: "from-violet-50 to-blue-50",
    description: "text-slate-700",
    decoration: "bg-violet-900/5",
  },

  peach: {
    background: "from-orange-50 to-rose-50",
    description: "text-slate-700",
    decoration: "bg-orange-900/5",
  },

  sunrise: {
    background: "from-amber-50 to-orange-50",
    description: "text-slate-700",
    decoration: "bg-amber-900/5",
  },

  rose: {
    background: "from-rose-50 to-pink-50",
    description: "text-slate-700",
    decoration: "bg-rose-900/5",
  },

  aqua: {
    background: "from-cyan-50 to-teal-50",
    description: "text-slate-700",
    decoration: "bg-cyan-900/5",
  },

  slate: {
    background: "from-slate-50 to-blue-50",
    description: "text-slate-700",
    decoration: "bg-slate-900/5",
  },

  sand: {
    background: "from-amber-50 to-stone-50",
    description: "text-slate-700",
    decoration: "bg-stone-900/5",
  },

  ice: {
    background: "from-cyan-50 to-indigo-50",
    description: "text-slate-700",
    decoration: "bg-indigo-900/5",
  },

  cream: {
    background: "from-yellow-50 to-orange-50",
    description: "text-slate-700",
    decoration: "bg-orange-900/5",
  },
};

export function CTASection({
  title,
  description,
  buttons,
  gradientType = "default",
  background = "transparent",
  className = "",
  padding = "xl",
}: CTASectionProps) {
  const gradient = gradientStyles[gradientType];

  return (
    <Section padding={padding} background={background} className={className}>
      <div
        className={`relative w-full max-w-full overflow-hidden rounded-lg bg-gradient-to-r ${gradient.background} p-4 text-slate-900 sm:rounded-2xl sm:p-6 md:rounded-3xl md:p-8 lg:p-12 xl:p-16`}
      >
        {/* Background Pattern */}
        <div className="bg-grid-pattern absolute inset-0 opacity-10" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-4xl space-y-3 text-center sm:space-y-4 md:space-y-6 lg:space-y-8">
          <h2 className="text-lg font-bold leading-tight sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h2>

          <p
            className={`text-xs leading-relaxed sm:text-sm md:text-base lg:text-lg xl:text-xl ${gradient.description}`}
          >
            {description}
          </p>

          <div className="flex w-full flex-col justify-center gap-2 pt-2 sm:flex-row sm:gap-3 md:gap-4 md:pt-4">
            {buttons.map((button, index) => (
              <Button
                key={index}
                size="lg"
                variant={button.variant === "secondary" ? "hero-outline" : "hero"}
              >
                <Link
                  href={button.href}
                  className={`flex w-full items-center justify-center gap-1 sm:gap-2 ${
                    button.iconDirection === "right" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {button.icon && <span className="flex-shrink-0">{button.icon}</span>}
                  <span className="text-xs sm:text-sm md:text-base">{button.label}</span>
                </Link>
              </Button>
            ))}
          </div>
        </div>

        {/* Decorative Elements */}
        <div
          className={`absolute right-1 top-1 h-8 w-8 rounded-full sm:right-2 sm:top-2 sm:h-12 sm:w-12 md:right-4 md:top-4 md:h-20 md:w-20 ${gradient.decoration}`}
        />

        <div
          className={`absolute bottom-1 left-1 h-6 w-6 rounded-full sm:bottom-2 sm:left-2 sm:h-10 sm:w-10 md:bottom-4 md:left-4 md:h-16 md:w-16 ${gradient.decoration}`}
        />
      </div>
    </Section>
  );
}
