"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Ruler, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { featuredProjects } from "@/data/projects";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import {
  fadeInUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  staggerItem,
} from "@/utils/animations";

const statusLabels = {
  completed: "Hoàn thành",
  "in-progress": "Đang thi công",
  "design-consultation": "Đang thiết kế",
};

const statusColors = {
  completed: "bg-green-100 text-green-800",
  "in-progress": "bg-blue-100 text-blue-800",
  "design-consultation": "bg-orange-100 text-orange-800",
};

export function FeaturedProjects() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <Section ref={elementRef} padding="xl" background="white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="space-y-16"
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              Dự án tiêu biểu
            </div>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Những{" "}
              <span className="relative text-green-600">
                Dự Án
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-green-200"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>{" "}
              Nổi Bật
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Khám phá những dự án tiêu biểu mà chúng tôi đã thực hiện thành công, từ cảnh quan sân
              vườn đến các công viên nước quy mô lớn.
            </p>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              variants={staggerItem}
              className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Project Image */}
              <motion.div
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
                className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="group relative h-64 overflow-hidden rounded-2xl shadow-2xl sm:h-80 lg:h-96">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute left-4 top-4">
                    <Badge className={`${statusColors[project.status]} font-semibold`}>
                      {statusLabels[project.status]}
                    </Badge>
                  </div>

                  {/* View Project Button */}
                  <div className="absolute bottom-4 right-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Button
                      size="sm"
                      className="rounded-full bg-white/90 text-gray-900 hover:bg-white"
                    >
                      <Link href={`/du-an/${project.id}`}>
                        Xem chi tiết
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-4 -right-4 -z-10 h-20 w-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 opacity-10" />
                <div className="absolute -left-4 -top-4 -z-10 h-16 w-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 opacity-10" />
              </motion.div>

              {/* Project Info */}
              <motion.div
                variants={index % 2 === 0 ? slideInRight : slideInLeft}
                className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="text-lg leading-relaxed text-gray-600">{project.description}</p>
                </div>

                {/* Project Details */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {project.location && (
                    <div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100">
                        <MapPin className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-500">Vị trí</div>
                        <div className="font-semibold text-gray-900">{project.location}</div>
                      </div>
                    </div>
                  )}

                  {project.year && (
                    <div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100">
                        <Calendar className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-500">Năm thực hiện</div>
                        <div className="font-semibold text-gray-900">{project.year}</div>
                      </div>
                    </div>
                  )}

                  {project.area && (
                    <div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100">
                        <Ruler className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-500">Diện tích</div>
                        <div className="font-semibold text-gray-900">{project.area}</div>
                      </div>
                    </div>
                  )}

                  {project.client && (
                    <div className="flex items-center space-x-3 rounded-lg bg-gray-50 p-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-orange-100">
                        <User className="h-5 w-5 text-orange-600" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-500">Khách hàng</div>
                        <div className="font-semibold text-gray-900">{project.client}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    className="rounded-full bg-green-600 px-8 py-6 text-lg font-semibold text-white hover:bg-green-700"
                  >
                    <Link href={`/du-an/${project.id}`} className="flex items-center gap-2">
                      Xem chi tiết dự án
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <motion.div variants={fadeInUp} className="text-center">
          <div className="rounded-2xl bg-gradient-to-r from-green-50 to-blue-50 p-8 md:p-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 md:text-3xl">
                Khám phá thêm nhiều dự án khác
              </h3>
              <p className="mx-auto max-w-2xl text-lg text-gray-600">
                Chúng tôi đã thực hiện hơn 150 dự án thành công. Xem toàn bộ danh sách để tìm hiểu
                thêm về kinh nghiệm và năng lực của chúng tôi.
              </p>
              <Button
                size="lg"
                className="rounded-full bg-gray-900 px-8 py-6 text-lg font-semibold text-white hover:bg-gray-800"
              >
                <Link href="/du-an" className="flex items-center gap-2">
                  Xem tất cả dự án
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
