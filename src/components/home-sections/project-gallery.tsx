"use client";

import { motion } from "framer-motion";
import { ArrowRight, Filter, Grid3X3, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import {
  featuredProjects,
  completedProjects,
  inProgressProjects,
  designConsultationProjects,
} from "@/data/projects";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { fadeInUp, staggerContainer, staggerItem, scaleIn } from "@/utils/animations";

export function ProjectGallery() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const [activeCategory, setActiveCategory] = useState("all");

  // Combine all projects for gallery - avoid duplicates and circular references
  const uniqueProjects = new Map();
  [
    ...featuredProjects,
    ...completedProjects,
    ...inProgressProjects,
    ...designConsultationProjects,
  ].forEach((project) => {
    uniqueProjects.set(project.id, project);
  });
  const allProjects = Array.from(uniqueProjects.values());

  // Calculate category counts with useMemo
  const categories = useMemo(
    () => [
      { id: "all", label: "Tất cả", count: allProjects.length },
      {
        id: "landscape",
        label: "Cảnh quan",
        count: allProjects.filter((p) => p.category === "landscape").length,
      },
      {
        id: "waterpark",
        label: "Công viên nước",
        count: allProjects.filter((p) => p.category === "waterpark").length,
      },
      {
        id: "eco-resort",
        label: "Eco Resort",
        count: allProjects.filter((p) => p.category === "eco-resort").length,
      },
      {
        id: "mountain-lake",
        label: "Hồ và Núi",
        count: allProjects.filter((p) => p.category === "mountain-lake").length,
      },
    ],
    [allProjects]
  );

  // Filter projects based on active category
  const filteredProjects =
    activeCategory === "all"
      ? allProjects
      : allProjects.filter((project) => project.category === activeCategory);

  // Create gallery items from project images - only include projects with images
  const galleryItems = filteredProjects
    .filter((project) => project.images && project.images.length > 0) // Only include projects with images
    .flatMap((project) => [
      {
        id: `${project.id}-cover`,
        image: project.coverImage,
        title: project.title,
        category: project.category,
        projectId: project.id,
        type: "cover",
      },
      ...project.images.map((image: string, index: number) => ({
        id: `${project.id}-${index}`,
        image,
        title: `${project.title} - Hình ${index + 1}`,
        category: project.category,
        projectId: project.id,
        type: "gallery",
      })),
    ])
    .slice(0, 12); // Limit to 12 items for performance

  // Debug logging - remove in production
  console.log("Gallery Debug Info:", {
    allProjects: allProjects.length,
    filteredProjects: filteredProjects.length,
    filteredProjectsWithImages: filteredProjects.filter((p) => p.images && p.images.length > 0)
      .length,
    galleryItems: galleryItems.length,
    firstFewItems: galleryItems.slice(0, 3),
  });

  return (
    <Section ref={elementRef} padding="xl" background="white">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="space-y-12"
      >
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div variants={fadeInUp} className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-800">
              <Grid3X3 className="mr-2 h-4 w-4" />
              Thư viện dự án
            </div>

            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Bộ Sưu Tập{" "}
              <span className="relative text-indigo-600">
                Hình Ảnh
                <svg
                  className="absolute -bottom-2 left-0 h-2 w-full text-indigo-200"
                  viewBox="0 0 200 8"
                  fill="currentColor"
                >
                  <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                </svg>
              </span>
            </h2>

            <p className="text-lg leading-relaxed text-gray-600">
              Khám phá những hình ảnh thực tế từ các dự án mà chúng tôi đã hoàn thành, thể hiện chất
              lượng và sự tỉ mỉ trong từng chi tiết.
            </p>
          </motion.div>
        </div>

        {/* Category Filter */}
        <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`inline-flex items-center rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "scale-105 transform bg-indigo-600 text-white shadow-lg"
                  : "bg-white text-gray-600 shadow-sm hover:bg-indigo-50 hover:text-indigo-600 hover:shadow-md"
              }`}
            >
              <Filter className="mr-2 h-4 w-4" />
              {category.label}
              <Badge
                variant="secondary"
                className={`ml-2 ${
                  activeCategory === category.id
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {category.count}
              </Badge>
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={`gallery-${index}`}
              variants={staggerItem}
              className="group relative overflow-hidden rounded-2xl bg-gray-100 shadow-lg transition-all duration-300 hover:shadow-2xl"
            >
              <div className="relative h-[200px] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={600}
                  height={600}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {/* Category Badge */}
                <div className="self-start">
                  <Badge className="bg-white/90 font-semibold text-gray-900">
                    {item.category === "landscape"
                      ? "Cảnh quan"
                      : item.category === "waterpark"
                        ? "Công viên nước"
                        : item.category === "eco-resort"
                          ? "Eco Resort"
                          : item.category === "mountain-lake"
                            ? "Hồ và Núi"
                            : item.category}
                  </Badge>
                </div>

                {/* Title and Action */}
                <div className="space-y-3">
                  <h4 className="line-clamp-2 text-sm font-semibold leading-tight text-white">
                    {item.title}
                  </h4>

                  <Link href={`/du-an/${item.projectId}`}>
                    <Button
                      size="sm"
                      className="w-full rounded-full bg-white/90 text-gray-900 hover:bg-white"
                    >
                      <ImageIcon className="mr-2 h-4 w-4" />
                      Xem dự án
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Hover Effect Ring */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-indigo-500 ring-opacity-0 transition-all duration-300 group-hover:ring-opacity-100" />
            </motion.div>
          ))}
        </motion.div>

        {/* Load More / View All */}
        <motion.div variants={scaleIn} className="text-center">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white md:p-12">
            {/* Background Pattern */}
            <div className="bg-grid-pattern absolute inset-0 opacity-10" />

            <div className="relative z-10 space-y-6">
              <div className="mb-4 flex items-center justify-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20">
                  <Grid3X3 className="h-8 w-8 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold md:text-3xl">
                Xem thêm {allProjects.length * 3}+ hình ảnh dự án
              </h3>

              <p className="mx-auto max-w-2xl text-lg text-indigo-100">
                Khám phá toàn bộ bộ sưu tập hình ảnh từ các dự án đã hoàn thành của chúng tôi, được
                phân loại theo từng lĩnh vực chuyên môn.
              </p>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  variant="secondary"
                  className="rounded-full bg-white px-8 py-6 text-lg font-semibold text-indigo-600 hover:bg-gray-50"
                >
                  <Link href="/du-an" className="flex items-center gap-2">
                    Xem tất cả dự án
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-white/30 px-8 py-6 text-lg font-semibold text-white hover:bg-white/10"
                >
                  <Link href="/thu-vien" className="flex items-center gap-2">
                    Thư viện hình ảnh
                  </Link>
                </Button>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute right-4 top-4 h-20 w-20 rounded-full bg-white/10" />
            <div className="absolute bottom-4 left-4 h-16 w-16 rounded-full bg-white/10" />
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );
}
