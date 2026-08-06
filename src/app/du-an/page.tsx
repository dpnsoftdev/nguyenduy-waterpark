import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Briefcase, CheckCircle, Construction, Lightbulb } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import {
  allProjects,
  completedProjects,
  inProgressProjects,
  designConsultationProjects,
  projectCategories,
} from "@/data/projects";

export const metadata: Metadata = generateSEOMetadata({
  title: "Dự án Công ty Xây dựng Nguyễn Duy",
  description:
    "Khám phá các dự án tiêu biểu của Công ty Xây dựng Nguyễn Duy: dự án đã hoàn thiện, đang thi công, đang tư vấn thiết kế - công viên nước, eco resort, cảnh quan sân vườn.",
  keywords: [
    "dự án công viên nước",
    "dự án eco resort",
    "dự án cảnh quan",
    "dự án đã hoàn thiện",
    "dự án đang thi công",
  ],
  canonical: "https://nguyenduy.com.vn/du-an",
});

const projectStatusCategories = [
  {
    id: "completed",
    title: "Đã hoàn thiện",
    description: "Các dự án đã hoàn thành và đưa vào vận hành",
    icon: CheckCircle,
    color: "green",
    count: completedProjects.length,
    href: "/du-an/da-hoan-thien",
  },
  {
    id: "in-progress",
    title: "Đang thi công",
    description: "Các dự án đang trong quá trình xây dựng",
    icon: Construction,
    color: "blue",
    count: inProgressProjects.length,
    href: "/du-an/dang-thi-cong",
  },
  {
    id: "design-consultation",
    title: "Đang tư vấn & thiết kế",
    description: "Các dự án trong giai đoạn lập kế hoạch và thiết kế",
    icon: Lightbulb,
    color: "orange",
    count: designConsultationProjects.length,
    href: "/du-an/dang-tu-van-thiet-ke",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Briefcase className="mr-2 h-4 w-4" />
              Dự án
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Dự Án{" "}
              <span className="relative text-blue-600">
                Tiêu Biểu
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-blue-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Khám phá các dự án xuất sắc của chúng tôi từ công viên nước, eco resort đến cảnh quan
              sân vườn trên khắp Việt Nam.
            </p>
          </div>
        </div>

        {/* Project Statistics */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <div className="mb-2 text-4xl font-bold text-blue-600">{allProjects.length}+</div>
            <div className="font-medium text-gray-600">Tổng dự án</div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <div className="mb-2 text-4xl font-bold text-green-600">{completedProjects.length}</div>
            <div className="font-medium text-gray-600">Đã hoàn thiện</div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <div className="mb-2 text-4xl font-bold text-blue-600">{inProgressProjects.length}</div>
            <div className="font-medium text-gray-600">Đang thi công</div>
          </div>
          <div className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <div className="mb-2 text-4xl font-bold text-orange-600">
              {designConsultationProjects.length}
            </div>
            <div className="font-medium text-gray-600">Đang thiết kế</div>
          </div>
        </div>
      </Section>

      {/* Project Categories by Status */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Dự Án Theo Giai Đoạn
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Xem các dự án của chúng tôi theo từng giai đoạn thực hiện
            </p>
          </div>

          {/* Status Categories Grid */}
          <div className="grid gap-8 md:grid-cols-3">
            {projectStatusCategories.map((category) => {
              const Icon = category.icon;
              const colorClasses = {
                green: {
                  bg: "bg-green-100",
                  text: "text-green-600",
                  border: "border-green-200",
                  hover: "hover:border-green-400",
                },
                blue: {
                  bg: "bg-blue-100",
                  text: "text-blue-600",
                  border: "border-blue-200",
                  hover: "hover:border-blue-400",
                },
                orange: {
                  bg: "bg-orange-100",
                  text: "text-orange-600",
                  border: "border-orange-200",
                  hover: "hover:border-orange-400",
                },
              }[category.color as "green" | "blue" | "orange"];

              return (
                <Link
                  key={category.id}
                  href={category.href}
                  className={`group rounded-2xl border-2 bg-white p-8 ${colorClasses.border} ${colorClasses.hover} transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                >
                  <div className="space-y-6">
                    <div
                      className={`h-16 w-16 ${colorClasses.bg} flex items-center justify-center rounded-2xl ${colorClasses.text} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-8 w-8" />
                    </div>

                    <div>
                      <h3 className="mb-2 flex items-center gap-2 text-2xl font-bold text-gray-900">
                        {category.title}
                        <span className={`text-lg font-semibold ${colorClasses.text}`}>
                          ({category.count})
                        </span>
                      </h3>
                      <p className="leading-relaxed text-gray-600">{category.description}</p>
                    </div>

                    <div className={`flex items-center gap-2 font-semibold ${colorClasses.text}`}>
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Featured Projects */}
      <Section padding="xl" background="white">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                Nổi bật
              </div>

              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
                Dự Án Nổi Bật
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Một số dự án tiêu biểu của chúng tôi
              </p>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {allProjects.slice(0, 6).map((project) => (
              <Link
                key={project.id}
                href={`/du-an/${project.id}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {/* Status Badge */}
                  <div className="absolute right-4 top-4">
                    {project.status === "completed" && (
                      <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                        Đã hoàn thiện
                      </span>
                    )}
                    {project.status === "in-progress" && (
                      <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                        Đang thi công
                      </span>
                    )}
                    {project.status === "design-consultation" && (
                      <span className="rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold text-white">
                        Đang thiết kế
                      </span>
                    )}
                  </div>

                  {/* Quick Info */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-4 text-sm">
                      {project.location && (
                        <span className="flex items-center gap-1">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {project.location}
                        </span>
                      )}
                      {project.year && (
                        <span className="flex items-center gap-1">
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                            <path
                              fillRule="evenodd"
                              d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {project.year}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                    {project.title}
                  </h3>
                  <p className="line-clamp-2 leading-relaxed text-gray-600">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between border-t pt-4">
                    {project.area && (
                      <span className="text-sm font-semibold text-gray-500">
                        Diện tích: {project.area}
                      </span>
                    )}
                    <span className="flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-3">
                      <span>Xem chi tiết</span>
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Project Categories */}
      <Section padding="xl" background="muted">
        <div className="space-y-16">
          {/* Header */}
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Dự Án Theo Lĩnh Vực
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Các dự án được phân loại theo chuyên môn và lĩnh vực
            </p>
          </div>

          {/* Categories Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {projectCategories
              .filter((cat) => cat.id !== "all")
              .map((category) => (
                <div
                  key={category.id}
                  className="rounded-2xl bg-white p-6 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-2 text-3xl font-bold text-blue-600">{category.count}</div>
                  <div className="font-semibold text-gray-900">{category.label}</div>
                </div>
              ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bạn có dự án cần tư vấn?"
        description="Liên hệ với chúng tôi để được tư vấn miễn phí về dự án của bạn từ đội ngũ chuyên gia giàu kinh nghiệm."
        buttons={[
          { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
          { label: "Xem dịch vụ", href: "/dich-vu", variant: "secondary" },
        ]}
        gradient="from-blue-600 to-blue-700"
        background="white"
      />
    </main>
  );
}
