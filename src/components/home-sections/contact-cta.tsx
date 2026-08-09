"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ArrowRight, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { companyInfo } from "@/data/company";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { fadeInUp, slideInLeft, slideInRight, staggerContainer } from "@/utils/animations";
import { CTASection } from "../shared";

export function ContactCTA() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <Section ref={elementRef} padding="xl" background="white" className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-emerald-50 to-transparent opacity-60" />
      <div className="absolute bottom-0 left-0 h-2/3 w-1/4 bg-gradient-to-r from-blue-50 to-transparent opacity-60" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <motion.div variants={slideInLeft} className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
                <MessageCircle className="mr-2 h-4 w-4" />
                Liên hệ tư vấn
              </div>

              <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Sẵn Sàng{" "}
                <span className="relative text-emerald-600">
                  Khởi Tạo
                  <svg
                    className="absolute -bottom-2 left-0 h-2 w-full text-emerald-200"
                    viewBox="0 0 200 8"
                    fill="currentColor"
                  >
                    <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                  </svg>
                </span>{" "}
                Dự Án?
              </h2>

              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>
                  Liên hệ với chúng tôi ngay hôm nay để nhận được tư vấn miễn phí và báo giá chi
                  tiết cho dự án của bạn.
                </p>

                <p>
                  Đội ngũ chuyên gia của chúng tôi sẵn sàng hỗ trợ 24/7, cam kết phản hồi trong vòng
                  30 phút và có mặt khảo sát trong 24 giờ.
                </p>
              </div>
            </div>

            {/* Quick Contact Options */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Button
                size="lg"
                className="h-auto flex-col space-y-2 rounded-2xl bg-emerald-600 px-6 py-6 text-lg font-semibold text-white hover:bg-emerald-700"
              >
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5" />
                  <span>Gọi ngay</span>
                </div>
                <div className="text-sm font-normal opacity-90">{companyInfo.hotline}</div>
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="h-auto flex-col space-y-2 rounded-2xl border-2 border-emerald-600 px-6 py-6 text-lg font-semibold text-emerald-600 hover:bg-emerald-50"
              >
                <div className="flex items-center space-x-2">
                  <Mail className="h-5 w-5" />
                  <span>Email</span>
                </div>
                <div className="text-sm font-normal opacity-80">{companyInfo.email}</div>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 border-t border-gray-200 pt-6">
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-emerald-600">30&apos;</div>
                <div className="text-sm text-gray-600">Phản hồi nhanh</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-blue-600">24h</div>
                <div className="text-sm text-gray-600">Khảo sát miễn phí</div>
              </div>
              <div className="text-center">
                <div className="mb-1 text-2xl font-bold text-purple-600">100%</div>
                <div className="text-sm text-gray-600">Tư vấn miễn phí</div>
              </div>
            </div>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div variants={slideInRight} className="space-y-6">
            {/* Office Address */}
            <div className="rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-blue-100">
                  <MapPin className="h-7 w-7 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-gray-900">Văn phòng chính</h4>
                  <p className="leading-relaxed text-gray-600">{companyInfo.address}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex h-auto items-center gap-1 p-0 font-semibold text-blue-600 hover:bg-blue-50 hover:text-blue-700"
                  >
                    Xem bản đồ
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="rounded-3xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-emerald-100">
                  <Clock className="h-7 w-7 text-emerald-600" />
                </div>
                <div className="space-y-3">
                  <h4 className="text-lg font-bold text-gray-900">Giờ làm việc</h4>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Thứ 2 - Thứ 6:</span>
                      <span className="font-semibold">8:00 - 18:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Thứ 7:</span>
                      <span className="font-semibold">8:00 - 12:00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Chủ nhật:</span>
                      <span className="font-semibold text-orange-600">Hỗ trợ khẩn cấp</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div className="rounded-3xl border border-orange-200 bg-gradient-to-br from-orange-50 to-red-50 p-8 shadow-lg transition-all duration-300 hover:shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-orange-100">
                  <Phone className="h-7 w-7 text-orange-600" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-gray-900">Hỗ trợ khẩn cấp</h4>
                  <p className="text-gray-600">Hỗ trợ 24/7 cho các trường hợp khẩn cấp</p>
                  <div className="text-xl font-bold text-orange-600">{companyInfo.hotline}</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div variants={fadeInUp} className="mt-16 text-center">
          <CTASection
            padding="none"
            title="Bắt đầu dự án ngay hôm nay!"
            description="Điền thông tin liên hệ bên dưới hoặc gọi trực tiếp để được tư vấn miễn phí từ đội ngũ chuyên gia. Chúng tôi cam kết phản hồi trong 30 phút và cung cấp báo giá chi tiết, lịch khảo sát dự án trong vòng 24 giờ."
            buttons={[
              {
                label: "Điền form liên hệ",
                href: "/lien-he",
                variant: "primary",
                icon: <MessageCircle className="h-5 w-5" />,
              },
            ]}
          />
        </motion.div>
      </motion.div>
    </Section>
  );
}
