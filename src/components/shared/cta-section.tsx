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

interface CTASectionProps {
  title: string;
  description: string;
  buttons: CTAButton[];
  gradient?: string;
  background?: "white" | "muted" | "transparent";
  textColor?: string;
  className?: string;
}

/**
 * CTASection - A reusable call-to-action section component
 *
 * @param title - The main heading text
 * @param description - The description text
 * @param buttons - Array of button configurations
 * @param gradient - Tailwind gradient classes (default: "from-blue-600 to-blue-700")
 * @param background - Background style for the Section component
 * @param textColor - Color for description text (default: varies by gradient)
 * @param className - Additional classes for the wrapper
 *
 * @example
 * <CTASection
 *   title="Bạn cần dịch vụ của chúng tôi?"
 *   description="Liên hệ với chúng tôi ngay để nhận tư vấn miễn phí từ đội ngũ chuyên gia."
 *   buttons={[
 *     { label: "Liên hệ ngay", href: "/lien-he", variant: "primary" },
 *     { label: "Xem dự án", href: "/du-an", variant: "secondary" }
 *   ]}
 *   gradient="from-blue-600 to-blue-700"
 * />
 */
export function CTASection({
  title,
  description,
  buttons,
  gradient = "from-blue-600 to-blue-700",
  background = "white",
  textColor,
  className,
}: CTASectionProps) {
  // Determine text color based on gradient
  const getDescriptionColor = () => {
    if (textColor) return textColor;
    if (gradient.includes("teal") || gradient.includes("cyan")) {
      return "text-teal-100";
    }
    if (gradient.includes("green") || gradient.includes("emerald")) {
      return "text-green-100";
    }
    if (gradient.includes("orange")) {
      return "text-orange-100";
    }
    if (gradient.includes("gray")) {
      return "text-gray-300";
    }
    return "text-blue-100";
  };

  // Determine button text color for primary variant
  const getButtonTextColor = () => {
    if (gradient.includes("teal") || gradient.includes("cyan")) {
      return "text-teal-600";
    }
    if (gradient.includes("green") || gradient.includes("emerald")) {
      return "text-green-600";
    }
    if (gradient.includes("orange")) {
      return "text-orange-600";
    }
    if (gradient.includes("gray")) {
      return "text-gray-900";
    }
    return "text-blue-600";
  };

  return (
    <Section padding="xl" background={background} className={className}>
      <div
        className={`bg-gradient-to-r ${gradient} relative w-full max-w-full overflow-hidden rounded-lg p-4 text-white sm:rounded-2xl sm:p-6 md:rounded-3xl md:p-8 lg:p-12 xl:p-16`}
      >
        {/* Background Pattern */}
        <div className="bg-grid-pattern absolute inset-0 opacity-10" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-4xl space-y-3 text-center sm:space-y-4 md:space-y-6 lg:space-y-8">
          <h2 className="text-lg font-bold leading-tight sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
            {title}
          </h2>

          <p
            className={`text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl ${getDescriptionColor()} leading-relaxed`}
          >
            {description}
          </p>

          <div className="flex w-full flex-col justify-center gap-2 pt-2 sm:flex-row sm:gap-3 md:gap-4 md:pt-4">
            {buttons.map((button, index) => (
              <Button
                key={index}
                size="lg"
                variant={button.variant === "secondary" ? "outline" : "secondary"}
                className={
                  button.variant === "secondary"
                    ? "w-full rounded-full border-2 border-white/30 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 sm:w-auto sm:px-6 sm:py-3 sm:text-sm md:px-8 md:py-4 md:text-base lg:text-lg"
                    : `w-full bg-white ${getButtonTextColor()} rounded-full px-4 py-2 text-xs font-semibold hover:bg-gray-50 sm:w-auto sm:px-6 sm:py-3 sm:text-sm md:px-8 md:py-4 md:text-base lg:text-lg`
                }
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
        <div className="absolute right-1 top-1 h-8 w-8 rounded-full bg-white/10 sm:right-2 sm:top-2 sm:h-12 sm:w-12 md:right-4 md:top-4 md:h-20 md:w-20" />
        <div className="absolute bottom-1 left-1 h-6 w-6 rounded-full bg-white/10 sm:bottom-2 sm:left-2 sm:h-10 sm:w-10 md:bottom-4 md:left-4 md:h-16 md:w-16" />
      </div>
    </Section>
  );
}
