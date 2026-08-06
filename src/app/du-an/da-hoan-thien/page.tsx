import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { completedProjects } from "@/data/projects";

export const metadata: Metadata = generateSEOMetadata({
  title: "Dự án đã hoàn thiện - Công ty Xây dựng Nguyễn Duy",
  description:
    "Khám phá các dự án đã hoàn thiện của Công ty Xây dựng Nguyễn Duy: công viên nước, eco resort, cảnh quan sân vườn tại các địa điểm trên khắp Việt Nam.",
  keywords: [
    "dự án hoàn thành",
    "công viên nước đã hoàn thiện",
    "eco resort hoàn thành",
    "dự án cảnh quan hoàn thành",
  ],
  canonical: "https://nguyenduy.com.vn/du-an/da-hoan-thien",
});

export default function CompletedProjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              <CheckCircle className="mr-2 h-4 w-4" />
              Đã hoàn thiện
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Dự Án{" "}
              <span className="relative text-green-600">
                Đã Hoàn Thiện
                <svg
                  className="absolute -bottom-2 left-0 h-3 w-full text-green-200"
                  viewBox="0 0 200 12"
                  fill="currentColor"
                >
                  <path d="M0,8 Q100,0 200,8 L200,12 L0,12 Z" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto max-w-3xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              Các dự án đã hoàn thành và đưa vào vận hành, minh chứng cho chất lượng và uy tín của
              chúng tôi.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-green-600">
                  {completedProjects.length}
                </div>
                <div className="font-medium text-gray-600">Dự án hoàn thiện</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-green-600">100%</div>
                <div className="font-medium text-gray-600">Chất lượng</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Completed Projects Grid */}
      <Section padding="xl" background="muted">
        <div className="space-y-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/du-an" className="transition-colors hover:text-blue-600">
              Dự án
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900">Đã hoàn thiện</span>
          </nav>

          {/* Projects Grid */}
          {completedProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {completedProjects.map((project) => (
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
                      <span className="flex items-center gap-1 rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                        <CheckCircle className="h-3 w-3" />
                        Đã hoàn thiện
                      </span>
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
                    <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-green-600">
                      {project.title}
                    </h3>
                    <p className="line-clamp-2 leading-relaxed text-gray-600">
                      {project.description}
                    </p>

                    {/* Project Details */}
                    <div className="flex flex-wrap gap-3 pt-2">
                      {project.area && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                          {project.area}
                        </span>
                      )}
                      {project.client && (
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
                          {project.client}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t pt-4">
                      <span className="text-sm font-semibold text-green-600">
                        Hoàn thành {project.year}
                      </span>
                      <span className="flex items-center gap-2 font-semibold text-green-600 transition-all group-hover:gap-3">
                        <span>Xem chi tiết</span>
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <div className="mb-4 text-gray-400">
                <CheckCircle className="mx-auto h-16 w-16" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Chưa có dự án nào</h3>
              <p className="text-gray-600">
                Hiện tại chưa có dự án đã hoàn thiện nào được công bố.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* Success Stories Section */}
      <Section padding="xl" background="white">
        <div className="space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Thành Công Của Chúng Tôi
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Những con số ấn tượng từ các dự án đã hoàn thiện
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            <div className="rounded-2xl bg-gradient-to-br from-green-50 to-green-100 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-green-600">15+</div>
              <div className="font-medium text-gray-700">Năm kinh nghiệm</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-blue-600">50+</div>
              <div className="font-medium text-gray-700">Khách hàng tin tưởng</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-purple-600">100%</div>
              <div className="font-medium text-gray-700">Cam kết chất lượng</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-orange-100 p-8 text-center">
              <div className="mb-2 text-4xl font-bold text-orange-600">24/7</div>
              <div className="font-medium text-gray-700">Hỗ trợ khách hàng</div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Dự án tiếp theo là của bạn?"
        description="Hãy để chúng tôi biến ý tưởng của bạn thành hiện thực với chất lượng hoàn hảo như những dự án đã hoàn thiện."
        buttons={[
          { label: "Liên hệ ngay", href: "/lien-he", variant: "primary" },
          { label: "Xem tất cả dự án", href: "/du-an", variant: "secondary" },
        ]}
        gradient="from-green-600 to-green-700"
        background="muted"
      />
    </main>
  );
}
