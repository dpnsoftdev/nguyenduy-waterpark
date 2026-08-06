"use client";

import { motion } from "framer-motion";
import { ArrowRight, Hammer, TreePine, Waves, Droplets, DraftingCompass, Leaf } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { mainServices } from "@/data/services";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";
import { CTASection } from "../shared";

const iconMap = {
  hammer: Hammer,
  "drafting-compass": DraftingCompass,
  "tree-pine": TreePine,
  leaf: Leaf,
  waves: Waves,
  droplets: Droplets,
};

export function CoreServices() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <Section
      ref={elementRef}
      padding="xl"
      background="muted"
      className="w-full max-w-full overflow-hidden"
    >
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="w-full max-w-full space-y-12 sm:space-y-16"
      >
        {/* Header */}
        <div className="mx-auto max-w-4xl px-4 text-center">
          <motion.div variants={fadeInUp} className="space-y-4 sm:space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl">
              Dịch Vụ{" "}
              <span className="relative text-blue-600">
                Chính
                <svg
                  className="absolute -bottom-1 left-0 h-1 w-full text-blue-200 sm:-bottom-2 sm:h-2"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
              Chúng tôi cung cấp đa dạng dịch vụ thiết kế và thi công với chất lượng cao, từ cảnh
              quan sân vườn đến các công trình phức tạp như công viên nước và hồ bơi sinh thái.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid w-full max-w-full gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3"
        >
          {mainServices.map((service) => {
            const IconComponent = iconMap[service.icon as keyof typeof iconMap] || Hammer;

            return (
              <motion.div key={service.id} variants={staggerItem} className="w-full">
                <Card className="group h-full w-full overflow-hidden border-0 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  {/* Service Image */}
                  <div className="relative h-40 w-full overflow-hidden sm:h-48">
                    <Image
                      src={service.image || "/images/services/default.jpg"}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                    {/* Icon */}
                    <div className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 shadow-lg backdrop-blur-sm sm:left-4 sm:top-4 sm:h-12 sm:w-12 sm:rounded-xl">
                      <IconComponent className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
                    </div>
                  </div>

                  <CardHeader className="pb-3 sm:pb-4">
                    <CardTitle className="text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600 sm:text-xl">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm leading-relaxed text-gray-600 sm:text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4 sm:space-y-6">
                    {/* Features List */}
                    {service.features && (
                      <ul className="space-y-1.5 sm:space-y-2">
                        {service.features.slice(0, 4).map((feature, featureIndex) => (
                          <li
                            key={featureIndex}
                            className="flex items-center text-xs text-gray-600 sm:text-sm"
                          >
                            <div className="mr-2 h-1 w-1 flex-shrink-0 rounded-full bg-blue-600 sm:mr-3 sm:h-1.5 sm:w-1.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* CTA Button */}
                    <Button
                      variant="ghost"
                      className="h-auto w-full justify-center rounded-lg p-2 text-blue-600 transition-all duration-200 hover:bg-blue-50 hover:text-blue-700 sm:justify-between sm:p-3"
                    >
                      <Link
                        href={`/dich-vu/${service.id}`}
                        className="flex w-full items-center justify-center gap-2"
                      >
                        <span className="text-sm font-semibold sm:text-base">Tìm hiểu thêm</span>
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div variants={fadeInUp} className="text-center">
          <CTASection
            title="Bạn cần tư vấn dịch vụ phù hợp?"
            description="Đội ngũ chuyên gia của chúng tôi sẵn sàng tư vấn miễn phí để tìm ra giải pháp tối ưu cho dự án của bạn."
            buttons={[
              {
                label: "Liên hệ tư vấn",
                href: "/lien-he",
                variant: "primary",
                icon: <ArrowRight className="h-5 w-5" />,
                iconDirection: "right",
              },
              { label: "Xem tất cả dịch vụ", href: "/dich-vu", variant: "secondary" },
            ]}
            gradient="from-blue-600 to-blue-700"
          />
        </motion.div>
      </motion.div>
    </Section>
  );
}
