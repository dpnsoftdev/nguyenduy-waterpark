"use client";

import { motion } from "framer-motion";
import { Award, Shield, Users, Clock, Wrench, DollarSign, CheckCircle, Phone } from "lucide-react";

import { Section } from "@/components/layout/section";
import { whyChooseUs, companyInfo } from "@/data/company";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from "@/utils/animations";

const iconMap = {
  award: Award,
  "shield-check": Shield,
  users: Users,
  clock: Clock,
  wrench: Wrench,
  "dollar-sign": DollarSign,
};

export function WhyChooseUs() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <Section ref={elementRef} padding="xl" background="white" className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-blue-50 to-transparent opacity-50" />
      <div className="absolute bottom-0 right-0 h-2/3 w-1/4 bg-gradient-to-l from-green-50 to-transparent opacity-50" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10 space-y-16"
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-800">
              <CheckCircle className="mr-2 h-4 w-4" />
              Vì sao chọn chúng tôi
            </div>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Những{" "}
              <span className="relative text-orange-600">
                Lý Do
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-orange-200"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>{" "}
              Khách Hàng Tin Tưởng
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Với cam kết mang lại chất lượng tốt nhất và dịch vụ hoàn hảo, chúng tôi tự hào là đối
              tác tin cậy của hàng trăm khách hàng trên toàn quốc.
            </p>
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3"
        >
          {whyChooseUs.map((item, index) => {
            const IconComponent = iconMap[item.icon as keyof typeof iconMap] || Award;

            return (
              <motion.div key={(item.id || "") + index} variants={staggerItem}>
                <div className="group h-full rounded-2xl border border-gray-100 bg-white p-3 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl sm:p-4 md:p-8">
                  {/* Icon */}
                  <div className="relative mb-3 sm:mb-4 md:mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl sm:h-14 sm:w-14 md:h-16 md:w-16">
                      <IconComponent className="h-6 w-6 text-white sm:h-7 sm:w-7 md:h-8 md:w-8" />
                    </div>

                    {/* Decorative ring */}
                    <div className="absolute -inset-2 -z-10 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>

                  {/* Content */}
                  <div className="space-y-2 sm:space-y-3 md:space-y-4">
                    <h3 className="text-sm font-bold text-gray-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-base md:text-xl">
                      {item.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-gray-600 sm:text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>

                  {/* Hover Effect Line */}
                  <div className="mt-6 h-1 w-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA Section */}
        <motion.div variants={scaleIn} className="text-center">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 p-8 text-white md:p-12">
            {/* Background Pattern */}
            <div className="bg-grid-pattern absolute inset-0 opacity-10" />

            {/* Floating Elements */}
            <div className="absolute left-6 top-6 h-20 w-20 animate-pulse rounded-full bg-white/10" />
            <div
              className="absolute bottom-6 right-6 h-16 w-16 animate-pulse rounded-full bg-white/10"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute right-12 top-1/2 h-12 w-12 animate-pulse rounded-full bg-white/10"
              style={{ animationDelay: "2s" }}
            />

            <div className="relative z-10 mx-auto max-w-3xl space-y-6">
              <h3 className="text-2xl font-bold leading-tight md:text-3xl lg:text-4xl">
                Sẵn sàng bắt đầu dự án cùng chúng tôi?
              </h3>

              <p className="text-lg leading-relaxed text-blue-100">
                Hãy để chúng tôi biến ý tưởng của bạn thành hiện thực với chất lượng và dịch vụ tốt
                nhất. Liên hệ ngay để được tư vấn miễn phí!
              </p>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <div className="group rounded-full bg-white/10 p-1 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
                  <button className="w-full transform rounded-full bg-white px-8 py-4 text-lg font-semibold text-blue-600 transition-all duration-300 hover:bg-gray-50 group-hover:scale-105">
                    <Phone className="mr-2 inline h-5 w-5" />
                    {companyInfo.hotline}
                  </button>
                </div>

                <div className="group rounded-full bg-white/10 p-1 backdrop-blur-sm transition-all duration-300 hover:bg-white/20">
                  <button className="w-full transform rounded-full border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-white hover:text-blue-600 group-hover:scale-105">
                    Nhận báo giá
                  </button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-2 gap-6 border-t border-white/20 pt-8 sm:grid-cols-4">
                <div className="text-center">
                  <div className="mb-1 text-2xl font-bold text-white">150+</div>
                  <div className="text-sm text-blue-100">Dự án</div>
                </div>
                <div className="text-center">
                  <div className="mb-1 text-2xl font-bold text-white">15+</div>
                  <div className="text-sm text-blue-100">Năm KN</div>
                </div>
                <div className="text-center">
                  <div className="mb-1 text-2xl font-bold text-white">98%</div>
                  <div className="text-sm text-blue-100">Hài lòng</div>
                </div>
                <div className="text-center">
                  <div className="mb-1 text-2xl font-bold text-white">24/7</div>
                  <div className="text-sm text-blue-100">Hỗ trợ</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
