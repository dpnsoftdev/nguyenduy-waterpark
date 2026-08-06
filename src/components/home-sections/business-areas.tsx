"use client";

import { motion } from "framer-motion";
import { ArrowRight, TreePine, Waves, Mountain } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/layout/section";
import { serviceCategories } from "@/data/services";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  slideInLeft,
  slideInRight,
} from "@/utils/animations";
import { CTASection } from "../shared";

const categoryIcons = {
  "eco-resort": TreePine,
  waterpark: Waves,
  "mountain-lake": Mountain,
};

const categoryImages = {
  "eco-resort": "/images/services/eco-resort-hero.jpg",
  waterpark: "/images/services/waterpark-hero.jpg",
  "mountain-lake": "/images/services/mountain-lake-hero.jpg",
};

const categoryColors = {
  "eco-resort": {
    gradient: "from-green-600 to-emerald-600",
    bg: "bg-green-50",
    text: "text-green-600",
    border: "border-green-200",
  },
  waterpark: {
    gradient: "from-blue-600 to-cyan-600",
    bg: "bg-blue-50",
    text: "text-blue-600",
    border: "border-blue-200",
  },
  "mountain-lake": {
    gradient: "from-purple-600 to-indigo-600",
    bg: "bg-purple-50",
    text: "text-purple-600",
    border: "border-purple-200",
  },
};

export function BusinessAreas() {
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
            <div className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1.5 text-xs font-semibold text-purple-800 sm:px-4 sm:py-2 sm:text-sm">
              Lĩnh vực kinh doanh
            </div>

            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl md:text-4xl lg:text-5xl">
              Chuyên Môn{" "}
              <span className="relative text-purple-600">
                Đa Dạng
                <svg
                  className="absolute -bottom-1 left-0 h-1 w-full text-purple-200 sm:-bottom-2 sm:h-2"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <p className="text-base leading-relaxed text-gray-600 sm:text-lg">
              Chúng tôi tập trung vào ba lĩnh vực chính, mỗi lĩnh vực đều có đội ngũ chuyên gia và
              kinh nghiệm sâu rộng để mang lại giải pháp tối ưu nhất.
            </p>
          </motion.div>
        </div>

        {/* Business Areas Grid */}
        <div className="w-full max-w-full space-y-10 sm:space-y-12 md:space-y-16">
          {serviceCategories.map((category, categoryIndex) => {
            const IconComponent =
              categoryIcons[category.id as keyof typeof categoryIcons] || TreePine;
            const colors = categoryColors[category.id as keyof typeof categoryColors];
            const image = categoryImages[category.id as keyof typeof categoryImages];

            return (
              <motion.div
                key={category.id}
                variants={staggerItem}
                className="w-full max-w-full space-y-6 sm:space-y-8"
              >
                {/* Category Header */}
                <div
                  className={`grid w-full max-w-full grid-cols-1 items-center gap-6 sm:gap-8 md:grid-cols-2 md:gap-12 ${
                    categoryIndex % 2 === 1 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Category Info */}
                  <motion.div
                    variants={categoryIndex % 2 === 0 ? slideInLeft : slideInRight}
                    className={`w-full space-y-4 sm:space-y-6 ${categoryIndex % 2 === 1 ? "md:order-2" : ""}`}
                  >
                    <div className="space-y-3 sm:space-y-4">
                      <div
                        className={`inline-flex items-center space-x-2 px-4 py-2 ${colors.bg} ${colors.border} rounded-full border sm:space-x-3 sm:px-6 sm:py-3`}
                      >
                        <IconComponent className={`h-4 w-4 ${colors.text} sm:h-6 sm:w-6`} />
                        <span className={`text-sm font-semibold ${colors.text} sm:text-base`}>
                          {category.title}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-900 sm:text-2xl md:text-3xl">
                        {category.description}
                      </h3>
                    </div>

                    <Button
                      size="lg"
                      className={`bg-gradient-to-r ${colors.gradient} rounded-full px-6 py-4 text-base font-semibold text-white hover:opacity-90 sm:w-auto sm:px-8 sm:py-6 sm:text-lg`}
                    >
                      <Link href={`/${category.id}`} className="flex items-center gap-2">
                        <span className="text-sm sm:text-base">Khám phá {category.title}</span>
                        <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
                      </Link>
                    </Button>
                  </motion.div>

                  {/* Category Image */}
                  <motion.div
                    variants={categoryIndex % 2 === 0 ? slideInRight : slideInLeft}
                    className={`relative w-full ${categoryIndex % 2 === 1 ? "md:order-1" : ""}`}
                  >
                    <div className="group relative h-48 w-full overflow-hidden rounded-2xl shadow-2xl sm:h-64 md:h-80">
                      <Image
                        src={image}
                        alt={category.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${colors.gradient} opacity-20`}
                      />
                    </div>

                    {/* Decorative Elements */}
                    <div
                      className={`absolute -bottom-3 -right-3 h-16 w-16 bg-gradient-to-br ${colors.gradient} -z-10 rounded-full opacity-10 sm:-bottom-4 sm:-right-4 sm:h-20 sm:w-20`}
                    />
                  </motion.div>
                </div>

                {/* Services Grid */}
                <motion.div
                  variants={staggerContainer}
                  className="grid w-full max-w-full grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4"
                >
                  {category.services.map((service) => (
                    <motion.div key={service.id} variants={staggerItem} className="w-full">
                      <Card className="group h-full w-full border-0 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <CardHeader className="pb-3 sm:pb-4">
                          <div
                            className={`h-10 w-10 ${colors.bg} mb-3 flex items-center justify-center rounded-lg transition-transform group-hover:scale-110 sm:mb-4 sm:h-12 sm:w-12`}
                          >
                            <IconComponent className={`h-5 w-5 ${colors.text} sm:h-6 sm:w-6`} />
                          </div>

                          <CardTitle className="text-base font-bold text-gray-900 transition-colors group-hover:text-gray-700 sm:text-lg">
                            {service.title}
                          </CardTitle>

                          <CardDescription className="text-xs leading-relaxed text-gray-600 sm:text-sm">
                            {service.description}
                          </CardDescription>
                        </CardHeader>

                        <CardContent>
                          <Button
                            variant="ghost"
                            className={`h-auto w-full justify-center p-2 ${colors.text} rounded-lg transition-all duration-200 hover:bg-opacity-10 sm:justify-between sm:p-3`}
                          >
                            <Link
                              href={service.href}
                              className="flex w-full items-center justify-center gap-2"
                            >
                              <span className="text-sm font-semibold sm:text-base">Chi tiết</span>
                              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1 sm:h-4 sm:w-4" />
                            </Link>
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div variants={fadeInUp} className="text-center">
          <CTASection
            title="Không biết chọn dịch vụ phù hợp?"
            description="Liên hệ với chúng tôi để được tư vấn miễn phí về giải pháp tối ưu cho dự án của bạn."
            buttons={[
              {
                label: "Tư vấn miễn phí",
                href: "/lien-he",
                variant: "primary",
                icon: <ArrowRight className="h-5 w-5" />,
                iconDirection: "right",
              },
              { label: "Xem tất cả dịch vụ", href: "/dich-vu", variant: "secondary" },
            ]}
            gradient="from-gray-900 to-gray-800"
          />
        </motion.div>
      </motion.div>
    </Section>
  );
}
