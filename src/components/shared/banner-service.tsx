import { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

interface BannerServiceProps {
  icon: ReactNode;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primaryAction?: {
    label: string;
    href: string;
  };
  secondaryAction?: {
    label: string;
    href: string;
  };
  className?: string;
}

export function BannerService({
  icon,
  badge,
  title,
  highlight,
  description,
  primaryAction = {
    label: "Xem dịch vụ",
    href: "#dich-vu",
  },
  secondaryAction = {
    label: "Tư vấn miễn phí",
    href: "/lien-he",
  },
  className,
}: BannerServiceProps) {
  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-cyan-900 ${className ?? ""}`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.2),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.2),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="relative z-10 mx-auto max-w-4xl px-8 py-16 text-center text-white">
          <div className="space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center rounded-full bg-white/10 px-6 py-3 text-sm font-semibold backdrop-blur-sm">
              <span className="mr-2 flex h-5 w-5 items-center justify-center">{icon}</span>
              {badge}
            </div>

            {/* Title */}
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
              {title}
              <br />
              <span className="relative bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {highlight}
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-blue-100 sm:text-xl">
              {description}
            </p>

            {/* CTA */}
            <div className="flex flex-col gap-4 pt-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="bg-cyan-500 text-white hover:bg-cyan-600">
                <Link href={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                <Link href={secondaryAction.href}>{secondaryAction.label}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
