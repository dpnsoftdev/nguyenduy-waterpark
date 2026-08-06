"use client";

import { motion } from "framer-motion";
import { Building, Calendar, Users as UsersIcon, UserCheck, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { companyStatistics } from "@/data/company";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from "@/utils/animations";

const iconMap = {
  building: Building,
  calendar: Calendar,
  users: UsersIcon,
  "user-check": UserCheck,
};

// Counter animation hook
function useCountAnimation(
  targetValue: number,
  duration: number = 2000,
  isVisible: boolean = false
) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(targetValue * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [targetValue, duration, isVisible]);

  return count;
}

// Statistic Card Component
interface StatisticCardProps {
  stat: (typeof companyStatistics)[0];
  index: number;
  isVisible: boolean;
}

function StatisticCard({ stat, index, isVisible }: StatisticCardProps) {
  const IconComponent = iconMap[stat.icon as keyof typeof iconMap] || Building;
  const animatedCount = useCountAnimation(stat.value, 2500, isVisible);

  return (
    <motion.div key={stat.id} variants={staggerItem} className="group">
      <div className="rounded-3xl border border-white/20 bg-white/10 p-4 text-center backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white/15 hover:shadow-2xl sm:p-6 md:p-8">
        {/* Icon */}
        <div className="mb-3 flex justify-center sm:mb-4 md:mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-white/30 sm:h-14 sm:w-14 md:h-16 md:w-16">
            <IconComponent className="h-6 w-6 text-white sm:h-7 sm:w-7 md:h-8 md:w-8" />
          </div>
        </div>

        {/* Number */}
        <div className="mb-2 sm:mb-3 md:mb-4">
          <span className="text-2xl font-bold tabular-nums text-white sm:text-3xl md:text-4xl lg:text-5xl">
            {animatedCount}
          </span>
          <span className="text-xl font-bold text-white/80 sm:text-2xl md:text-3xl lg:text-4xl">
            {stat.suffix}
          </span>
        </div>

        {/* Label */}
        <div className="text-xs font-semibold text-blue-100 sm:text-sm md:text-lg">
          {stat.label}
        </div>

        {/* Progress Bar Animation */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/20">
          <motion.div
            initial={{ width: "0%" }}
            animate={isVisible ? { width: "100%" } : { width: "0%" }}
            transition={{
              duration: 2,
              delay: index * 0.2,
              ease: "easeOut",
            }}
            className="h-full rounded-full bg-gradient-to-r from-white/60 to-white/80"
          />
        </div>
      </div>
    </motion.div>
  );
}

export function CompanyStatistics() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.3 });

  return (
    <Section
      ref={elementRef}
      padding="xl"
      background="primary"
      className="relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800" />
      <div className="bg-grid-pattern absolute inset-0 opacity-10" />

      {/* Floating Decorative Elements */}
      <div className="absolute left-10 top-10 h-32 w-32 animate-pulse rounded-full bg-white/5 blur-xl" />
      <div
        className="absolute bottom-10 right-10 h-40 w-40 animate-pulse rounded-full bg-white/5 blur-xl"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute right-20 top-1/2 h-20 w-20 animate-pulse rounded-full bg-white/5 blur-xl"
        style={{ animationDelay: "2s" }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 space-y-16"
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              <TrendingUp className="mr-2 h-4 w-4" />
              Thống kê thành tích
            </div>

            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Con Số{" "}
              <span className="relative">
                Ấn Tượng
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-white/30"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <p className="text-lg leading-relaxed text-blue-100">
              Những con số này thể hiện sự tin tưởng và hài lòng của khách hàng đối với chất lượng
              dịch vụ và năng lực chuyên môn của chúng tôi.
            </p>
          </motion.div>
        </div>

        {/* Statistics Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-2 md:gap-8 lg:grid-cols-4"
        >
          {companyStatistics.map((stat, index) => (
            <StatisticCard key={stat.id} stat={stat} index={index} isVisible={isVisible} />
          ))}
        </motion.div>

        {/* Bottom Content */}
        <motion.div variants={scaleIn} className="text-center">
          <div className="mx-auto max-w-4xl">
            <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
              {/* Text Content */}
              <div className="space-y-6 text-left">
                <h3 className="text-2xl font-bold leading-tight text-white md:text-3xl">
                  Hành trình 15 năm xây dựng uy tín
                </h3>

                <div className="space-y-4 leading-relaxed text-blue-100">
                  <p>
                    Từ những ngày đầu thành lập với chỉ vài dự án nhỏ, đến nay chúng tôi đã trở
                    thành đơn vị hàng đầu trong lĩnh vực thiết kế và thi công cảnh quan.
                  </p>

                  <p>
                    Mỗi con số trong thống kê trên đều được xây dựng từ sự tận tâm, chuyên nghiệp và
                    cam kết mang lại giá trị tốt nhất cho khách hàng.
                  </p>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    variant="secondary"
                    className="rounded-full bg-white px-8 py-6 text-lg font-semibold text-blue-600 hover:bg-gray-50"
                  >
                    <Link href="/gioi-thieu">Hồ sơ năng lực</Link>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-full border-2 border-white/30 px-8 py-6 text-lg font-semibold text-white hover:bg-white/10"
                  >
                    <Link href="/gioi-thieu">Lịch sử hình thành</Link>
                  </Button>
                </div>
              </div>

              {/* Achievement Highlights */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/20">
                      <UserCheck className="h-6 w-6 text-green-300" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">ISO 9001:2015</div>
                      <div className="text-sm text-blue-200">Chứng nhận chất lượng quốc tế</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/20">
                      <Building className="h-6 w-6 text-yellow-300" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">Top 10</div>
                      <div className="text-sm text-blue-200">Công ty xây dựng uy tín nhất</div>
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
                  <div className="flex items-center space-x-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/20">
                      <TrendingUp className="h-6 w-6 text-purple-300" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">100%</div>
                      <div className="text-sm text-blue-200">Dự án hoàn thành đúng hạn</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
