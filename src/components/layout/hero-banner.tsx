"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, staggerItem } from "@/utils/animations";

export function HeroBanner() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Background Pattern */}
      <div className="bg-grid-pattern absolute inset-0 opacity-5" />

      {/* Hero Content */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          {/* Main Title */}
          <motion.h1
            variants={fadeInUp}
            className="mb-6 text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl"
          >
            Xây Dựng{" "}
            <span className="relative text-blue-600">
              Uy Tín
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-blue-200"
                viewBox="0 0 200 12"
                fill="currentColor"
              >
                <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
              </svg>
            </span>
            <br />
            Chất Lượng <span className="text-green-600">Hàng Đầu</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={staggerItem}
            className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl"
          >
            Chuyên thiết kế và thi công các công trình cảnh quan sân vườn, công viên nước, hồ bơi
            sinh thái với hơn 15 năm kinh nghiệm và đội ngũ chuyên nghiệp
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerItem}
            className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="transform rounded-full bg-blue-600 px-8 py-6 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-blue-700 hover:shadow-xl"
            >
              <Link href="/lien-he" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Liên hệ tư vấn
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="rounded-full border-2 border-gray-300 bg-white/80 px-8 py-6 text-lg font-semibold text-gray-700 backdrop-blur-sm transition-all duration-300 hover:border-blue-600 hover:bg-white hover:text-blue-600"
            >
              <Link href="/du-an" className="flex items-center gap-2">
                Xem dự án
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </motion.div>

          {/* Company Stats Preview */}
          <motion.div
            variants={staggerItem}
            className="mx-auto grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8"
          >
            <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm">
              <div className="mb-1 text-2xl font-bold text-blue-600 sm:text-3xl">150+</div>
              <div className="text-sm font-medium text-gray-600">Dự án hoàn thành</div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm">
              <div className="mb-1 text-2xl font-bold text-green-600 sm:text-3xl">15+</div>
              <div className="text-sm font-medium text-gray-600">Năm kinh nghiệm</div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm">
              <div className="mb-1 text-2xl font-bold text-purple-600 sm:text-3xl">98%</div>
              <div className="text-sm font-medium text-gray-600">Khách hàng hài lòng</div>
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/70 p-6 shadow-lg backdrop-blur-sm">
              <div className="mb-1 text-2xl font-bold text-orange-600 sm:text-3xl">50+</div>
              <div className="text-sm font-medium text-gray-600">Chuyên gia</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div
        className="absolute left-10 top-20 h-20 w-20 animate-bounce rounded-full bg-blue-200 opacity-20"
        style={{ animationDelay: "0s", animationDuration: "3s" }}
      />
      <div
        className="absolute bottom-20 right-10 h-16 w-16 animate-bounce rounded-full bg-green-200 opacity-20"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      />
      <div
        className="absolute right-20 top-1/2 h-12 w-12 animate-bounce rounded-full bg-purple-200 opacity-20"
        style={{ animationDelay: "2s", animationDuration: "5s" }}
      />

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
      >
        <div className="flex flex-col items-center text-gray-400">
          <span className="mb-2 text-sm font-medium">Cuộn để khám phá</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex h-10 w-6 justify-center rounded-full border-2 border-gray-300"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="mt-2 h-3 w-1 rounded-full bg-gray-400"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
