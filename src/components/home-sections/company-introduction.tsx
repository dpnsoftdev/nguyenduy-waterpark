"use client";

import { motion } from "framer-motion";
import { Award, Clock, Shield, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerItem,
} from "@/utils/animations";

export function CompanyIntroduction() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <Section ref={elementRef} padding="xl" background="white" className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-blue-50 to-transparent opacity-50" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
      >
        {/* Content */}
        <div className="space-y-8">
          <motion.div variants={slideInLeft} className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Award className="mr-2 h-4 w-4" />
              Về chúng tôi
            </div>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
              Đối Tác Tin Cậy Cho Mọi{" "}
              <span className="relative text-blue-600">
                Công Trình
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-blue-200"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <div className="space-y-4 text-lg leading-relaxed text-gray-600">
              <p>
                <strong className="text-gray-900">Công ty Xây dựng Nguyễn Duy</strong> là đơn vị
                hàng đầu trong lĩnh vực thiết kế và thi công các công trình cảnh quan, công viên
                nước, và hồ bơi sinh thái tại Việt Nam.
              </p>

              <p>
                Với hơn 15 năm kinh nghiệm và đội ngũ chuyên gia giàu kinh nghiệm, chúng tôi đã hoàn
                thành hơn 150 dự án lớn nhỏ trên khắp cả nước, mang lại sự hài lòng tuyệt đối cho
                khách hàng.
              </p>

              <p>
                Chúng tôi cam kết mang đến những giải pháp sáng tạo, chất lượng cao với chi phí hợp
                lý, luôn đặt lợi ích và sự tin tưởng của khách hàng lên hàng đầu.
              </p>
            </div>
          </motion.div>

          {/* Key Features */}
          <motion.div variants={staggerItem} className="grid gap-6 sm:grid-cols-2">
            <div className="flex items-start space-x-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 p-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">Chất lượng đảm bảo</h4>
                <p className="text-sm text-gray-600">
                  Cam kết chất lượng cao với tiêu chuẩn quốc tế
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 rounded-xl bg-gradient-to-r from-green-50 to-green-100 p-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-green-600">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">Tiến độ đúng hẹn</h4>
                <p className="text-sm text-gray-600">Hoàn thành đúng thời gian cam kết</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 rounded-xl bg-gradient-to-r from-purple-50 to-purple-100 p-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-purple-600">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">Đội ngũ chuyên nghiệp</h4>
                <p className="text-sm text-gray-600">Kỹ sư và thợ lành nghề giàu kinh nghiệm</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 rounded-xl bg-gradient-to-r from-orange-50 to-orange-100 p-4">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-orange-600">
                <Award className="h-6 w-6 text-white" />
              </div>
              <div>
                <h4 className="mb-1 font-semibold text-gray-900">Uy tín hàng đầu</h4>
                <p className="text-sm text-gray-600">Được khách hàng tin tưởng và đánh giá cao</p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeInUp} className="flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              className="rounded-full bg-blue-600 px-8 py-6 text-lg font-semibold text-white hover:bg-blue-700"
            >
              <Link href="/gioi-thieu">Tìm hiểu thêm</Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-gray-300 px-8 py-6 text-lg font-semibold text-gray-700 hover:border-blue-600 hover:text-blue-600"
            >
              <Link href="/ho-so-nang-luc">Xem hồ sơ năng lực</Link>
            </Button>
          </motion.div>
        </div>

        {/* Images */}
        <motion.div variants={slideInRight} className="relative">
          <div className="grid grid-cols-2 gap-4">
            {/* Main Image */}
            <div className="relative col-span-2 h-64 overflow-hidden rounded-2xl shadow-2xl sm:h-80">
              <Image
                src="/images/company/main-office.jpg"
                alt="Văn phòng chính Công ty Xây dựng Nguyễn Duy"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Smaller Images */}
            <div className="relative h-32 overflow-hidden rounded-xl shadow-xl sm:h-40">
              <Image
                src="/images/company/team.jpg"
                alt="Đội ngũ chuyên gia Công ty Xây dựng Nguyễn Duy"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>

            <div className="relative h-32 overflow-hidden rounded-xl shadow-xl sm:h-40">
              <Image
                src="/images/company/equipment.jpg"
                alt="Thiết bị thi công hiện đại"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          </div>

          {/* Floating Stats Card */}
          <div className="absolute -bottom-6 -left-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
            <div className="text-center">
              <div className="mb-1 text-3xl font-bold text-blue-600">15+</div>
              <div className="text-sm font-medium text-gray-600">Năm kinh nghiệm</div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-10" />
          <div className="absolute -left-8 top-1/2 h-16 w-16 rounded-full bg-gradient-to-br from-green-400 to-green-600 opacity-10" />
        </motion.div>
      </motion.div>
    </Section>
  );
}
