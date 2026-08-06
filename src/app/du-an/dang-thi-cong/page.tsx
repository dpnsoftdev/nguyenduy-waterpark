import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Construction } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { inProgressProjects } from "@/data/projects";

export const metadata: Metadata = generateSEOMetadata({
  title: "Dự án đang thi công - Công ty Xây dựng Nguyễn Duy",
  description:
    "Theo dõi tiến độ các dự án đang thi công của Công ty Xây dựng Nguyễn Duy: công viên nước, eco resort, cảnh quan sân vườn đang được xây dựng.",
  keywords: [
    "dự án đang thi công",
    "dự án đang xây dựng",
    "tiến độ dự án",
    "công viên nước đang xây dựng",
  ],
  canonical: "https://nguyenduy.com.vn/du-an/dang-thi-cong",
});

export default function InProgressProjectsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Construction className="mr-2 h-4 w-4" />
              Đang thi công
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Dự Án{" "}
              <span className="relative text-blue-600">
                Đang Thi Công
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
              Các dự án đang trong quá trình xây dựng với tiến độ đảm bảo và chất lượng được kiểm
              soát chặt chẽ.
            </p>

            <div className="flex items-center justify-center gap-8 pt-4">
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-blue-600">
                  {inProgressProjects.length}
                </div>
                <div className="font-medium text-gray-600">Dự án đang thi công</div>
              </div>
              <div className="h-12 w-px bg-gray-300" />
              <div className="text-center">
                <div className="mb-1 text-4xl font-bold text-blue-600">
                  {new Date().getFullYear()}
                </div>
                <div className="font-medium text-gray-600">Năm hiện tại</div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* In Progress Projects Grid */}
      <Section padding="xl" background="muted">
        <div className="space-y-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/du-an" className="transition-colors hover:text-blue-600">
              Dự án
            </Link>
            <span>/</span>
            <span className="font-medium text-gray-900">Đang thi công</span>
          </nav>

          {/* Projects Grid */}
          {inProgressProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {inProgressProjects.map((project) => (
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
                      <span className="flex animate-pulse items-center gap-1 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                        <Construction className="h-3 w-3" />
                        Đang thi công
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
                    <h3 className="text-xl font-bold text-gray-900 transition-colors group-hover:text-blue-600">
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
                      <span className="text-sm font-semibold text-blue-600">
                        Dự kiến {project.year}
                      </span>
                      <span className="flex items-center gap-2 font-semibold text-blue-600 transition-all group-hover:gap-3">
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
                <Construction className="mx-auto h-16 w-16" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900">Chưa có dự án nào</h3>
              <p className="text-gray-600">
                Hiện tại chưa có dự án đang thi công nào được công bố.
              </p>
            </div>
          )}
        </div>
      </Section>

      {/* Construction Process Section */}
      <Section padding="xl" background="white">
        <div className="space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Quy Trình Thi Công
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Chúng tôi tuân thủ quy trình thi công chuyên nghiệp và chặt chẽ
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            {[
              {
                step: 1,
                title: "Khảo sát",
                description: "Khảo sát mặt bằng và điều kiện thi công",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                      fillRule="evenodd"
                      d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                step: 2,
                title: "Chuẩn bị",
                description: "Chuẩn bị vật tư và nhân lực thi công",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                step: 3,
                title: "Thi công",
                description: "Thực hiện thi công theo đúng thiết kế",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                step: 4,
                title: "Nghiệm thu",
                description: "Kiểm tra và nghiệm thu chất lượng",
                icon: (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
            ].map((process) => (
              <div
                key={process.step}
                className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-8 text-center transition-all duration-300 hover:shadow-lg"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white">
                  {process.icon}
                </div>
                <div className="mb-2 text-sm font-bold text-blue-600">Bước {process.step}</div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">{process.title}</h3>
                <p className="text-sm text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Quality Assurance */}
      <Section padding="xl" background="muted">
        <div className="space-y-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">
              Cam Kết Chất Lượng
            </h2>
            <p className="text-lg leading-relaxed text-gray-600">
              Mọi dự án đều được giám sát chặt chẽ để đảm bảo chất lượng
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                title: "Giám sát 24/7",
                description: "Giám sát tiến độ và chất lượng thi công liên tục",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path
                      fillRule="evenodd"
                      d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                title: "Đúng tiến độ",
                description: "Cam kết hoàn thành dự án đúng thời gian đã định",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
              {
                title: "Báo cáo minh bạch",
                description: "Cung cấp báo cáo tiến độ định kỳ cho khách hàng",
                icon: (
                  <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path
                      fillRule="evenodd"
                      d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z"
                      clipRule="evenodd"
                    />
                  </svg>
                ),
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white p-8 text-center shadow-lg transition-all duration-300 hover:shadow-xl"
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Bắt đầu dự án của bạn ngay hôm nay"
        description="Liên hệ với chúng tôi để được tư vấn và lập kế hoạch thi công dự án của bạn một cách chuyên nghiệp."
        buttons={[
          { label: "Liên hệ tư vấn", href: "/lien-he", variant: "primary" },
          { label: "Xem tất cả dự án", href: "/du-an", variant: "secondary" },
        ]}
        gradient="from-blue-600 to-blue-700"
        background="white"
      />
    </main>
  );
}
