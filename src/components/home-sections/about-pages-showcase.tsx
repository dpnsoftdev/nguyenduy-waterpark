"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Clock, Award, Phone, Newspaper, Users } from "lucide-react";
import Link from "next/link";

import { Section } from "@/components/layout/section";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { staggerContainer, staggerItem } from "@/utils/animations";

const aboutPages = [
  {
    id: "about",
    title: "Giới Thiệu",
    description: "Tìm hiểu về câu chuyện, sứ mệnh, tầm nhìn và giá trị cốt lõi của công ty",
    icon: BookOpen,
    href: "/gioi-thieu",
    color: "blue",
  },
  {
    id: "history",
    title: "Lịch Sử",
    description:
      "Khám phá hành trình phát triển từ năm 2009 đến hiện tại với các cột mốc quan trọng",
    icon: Clock,
    href: "/lich-su-hinh-thanh",
    color: "green",
  },
  {
    id: "profile",
    title: "Hồ Sơ Năng Lực",
    description: "Xem các chứng chỉ, giấy phép, kinh nghiệm, và năng lực chuyên môn của chúng tôi",
    icon: Award,
    href: "/ho-so-nang-luc",
    color: "purple",
  },
  {
    id: "services",
    title: "Dịch Vụ",
    description: "Khám phá các dịch vụ chính và quy trình thực hiện của công ty",
    icon: Users,
    href: "/dich-vu",
    color: "orange",
  },
  {
    id: "news",
    title: "Tin Tức",
    description: "Cập nhật những bài viết mới nhất về dự án, công nghệ, và xu hướng ngành",
    icon: Newspaper,
    href: "/tin-tuc",
    color: "red",
  },
  {
    id: "contact",
    title: "Liên Hệ",
    description: "Liên hệ với chúng tôi qua điện thoại, email, hoặc biểu mẫu trực tuyến",
    icon: Phone,
    href: "/lien-he",
    color: "cyan",
  },
];

const colorClasses = {
  blue: "from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-200",
  green: "from-green-50 to-green-100 border-green-200 hover:from-green-100 hover:to-green-200",
  purple:
    "from-purple-50 to-purple-100 border-purple-200 hover:from-purple-100 hover:to-purple-200",
  orange:
    "from-orange-50 to-orange-100 border-orange-200 hover:from-orange-100 hover:to-orange-200",
  red: "from-red-50 to-red-100 border-red-200 hover:from-red-100 hover:to-red-200",
  cyan: "from-cyan-50 to-cyan-100 border-cyan-200 hover:from-cyan-100 hover:to-cyan-200",
};

const iconColorClasses = {
  blue: "text-blue-600 bg-blue-100",
  green: "text-green-600 bg-green-100",
  purple: "text-purple-600 bg-purple-100",
  orange: "text-orange-600 bg-orange-100",
  red: "text-red-600 bg-red-100",
  cyan: "text-cyan-600 bg-cyan-100",
};

export function AboutPagesShowcase() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <Section ref={elementRef} padding="xl" background="muted" className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-50 to-transparent opacity-50" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 space-y-16"
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={staggerItem} className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <BookOpen className="mr-2 h-4 w-4" />
              Tìm hiểu thêm
            </div>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Khám Phá Công Ty{" "}
              <span className="relative text-blue-600">
                Chúng Tôi
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-blue-200"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Xem các trang khác để tìm hiểu thêm về công ty, lịch sử, dịch vụ, và cách liên hệ với
              chúng tôi
            </p>
          </motion.div>
        </div>

        {/* About Pages Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3"
        >
          {aboutPages.map((page) => {
            const IconComponent = page.icon;
            const colorClass = colorClasses[page.color as keyof typeof colorClasses];
            const iconColorClass = iconColorClasses[page.color as keyof typeof iconColorClasses];

            return (
              <motion.div key={page.id} variants={staggerItem}>
                <Link href={page.href}>
                  <div
                    className={`bg-gradient-to-br ${colorClass} flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-4 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-6 md:p-8`}
                  >
                    {/* Icon */}
                    <div className="mb-3 sm:mb-4 md:mb-6">
                      <div
                        className={`h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 ${iconColorClass} flex items-center justify-center rounded-xl`}
                      >
                        <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 space-y-2 sm:space-y-2 md:space-y-3">
                      <h3 className="text-sm font-bold text-gray-900 sm:text-base md:text-xl">
                        {page.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-gray-700 sm:text-sm md:text-base">
                        {page.description}
                      </p>
                    </div>

                    {/* Arrow */}
                    <div className="group mt-4 flex items-center text-xs font-semibold text-gray-600 transition-colors hover:text-gray-900 sm:text-sm md:mt-6 md:text-base">
                      <span>Xem thêm</span>
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5 md:h-5 md:w-5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </Section>
  );
}
