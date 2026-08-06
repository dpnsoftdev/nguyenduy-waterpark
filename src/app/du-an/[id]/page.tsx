import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Ruler,
  User,
  CheckCircle,
  Construction,
  Lightbulb,
} from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";
import { allProjects } from "@/data/projects";

interface ProjectPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return allProjects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = allProjects.find((p) => p.id === params.id);

  if (!project) {
    return {
      title: "Dự án không tồn tại",
    };
  }

  return generateSEOMetadata({
    title: `${project.title} - Công ty Xây dựng Nguyễn Duy`,
    description: project.description,
    keywords: [project.title, project.category, project.location || "", "dự án xây dựng"],
    canonical: `https://nguyenduy.com.vn/du-an/${project.id}`,
    ogImage: project.coverImage,
  });
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const project = allProjects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  const statusConfig = {
    completed: {
      label: "Đã hoàn thiện",
      icon: CheckCircle,
      color: "green",
      bgColor: "bg-green-100",
      textColor: "text-green-800",
      badgeColor: "bg-green-600",
    },
    "in-progress": {
      label: "Đang thi công",
      icon: Construction,
      color: "blue",
      bgColor: "bg-blue-100",
      textColor: "text-blue-800",
      badgeColor: "bg-blue-600",
    },
    "design-consultation": {
      label: "Đang tư vấn & thiết kế",
      icon: Lightbulb,
      color: "orange",
      bgColor: "bg-orange-100",
      textColor: "text-orange-800",
      badgeColor: "bg-orange-600",
    },
  };

  const status = statusConfig[project.status];
  const StatusIcon = status.icon;

  // Get related projects (same category, different id)
  const relatedProjects = allProjects
    .filter((p) => p.category === project.category && p.id !== project.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen">
      {/* Hero Section with Cover Image */}
      <Section padding="none" background="transparent" className="pt-20">
        <div className="relative h-[60vh] max-h-[600px] min-h-[400px]">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

          {/* Content Overlay */}
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 pb-12 sm:px-6 lg:px-8">
              {/* Breadcrumb */}
              <nav className="mb-6 flex items-center gap-2 text-sm text-white/80">
                <Link
                  href="/du-an"
                  className="flex items-center gap-2 transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Dự án
                </Link>
                <span>/</span>
                <span className="text-white">{project.title}</span>
              </nav>

              {/* Title and Status */}
              <div className="max-w-4xl space-y-4">
                <div
                  className={`inline-flex items-center px-4 py-2 ${status.bgColor} ${status.textColor} rounded-full text-sm font-semibold`}
                >
                  <StatusIcon className="mr-2 h-4 w-4" />
                  {status.label}
                </div>

                <h1 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                  {project.title}
                </h1>

                <p className="text-lg leading-relaxed text-white/90 sm:text-xl">
                  {project.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Project Details */}
      <Section padding="xl" background="white">
        <div className="grid gap-12 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-12 lg:col-span-2">
            {/* Project Info */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">Thông Tin Dự Án</h2>

              <div className="prose prose-lg max-w-none text-gray-600">
                <p className="leading-relaxed">{project.description}</p>

                {/* Additional project details can be added here */}
                {project.status === "completed" && (
                  <p className="mt-4 leading-relaxed">
                    Dự án đã được hoàn thành và đưa vào vận hành, đáp ứng đầy đủ các yêu cầu kỹ
                    thuật và tiêu chuẩn chất lượng cao nhất.
                  </p>
                )}

                {project.status === "in-progress" && (
                  <p className="mt-4 leading-relaxed">
                    Dự án đang trong giai đoạn thi công với tiến độ được kiểm soát chặt chẽ và chất
                    lượng được đảm bảo theo đúng thiết kế.
                  </p>
                )}

                {project.status === "design-consultation" && (
                  <p className="mt-4 leading-relaxed">
                    Dự án đang trong giai đoạn tư vấn và thiết kế chi tiết, nghiên cứu các giải pháp
                    tối ưu để đáp ứng nhu cầu của khách hàng.
                  </p>
                )}
              </div>
            </div>

            {/* Project Gallery */}
            {project.images && project.images.length > 0 && (
              <div>
                <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
                  Hình Ảnh Dự Án
                </h2>

                <div className="grid gap-6 md:grid-cols-2">
                  {project.images.map((image, index) => (
                    <div
                      key={index}
                      className="relative h-64 overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                    >
                      <Image
                        src={image}
                        alt={`${project.title} - Hình ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Features */}
            <div>
              <h2 className="mb-6 text-2xl font-bold text-gray-900 sm:text-3xl">
                Đặc Điểm Nổi Bật
              </h2>

              <div className="grid gap-6 md:grid-cols-2">
                {[
                  {
                    title: "Thiết kế độc đáo",
                    description: "Thiết kế sáng tạo phù hợp với địa hình và văn hóa địa phương",
                  },
                  {
                    title: "Chất lượng cao",
                    description: "Sử dụng vật liệu chất lượng cao và công nghệ tiên tiến",
                  },
                  {
                    title: "Thân thiện môi trường",
                    description: "Giải pháp bền vững và thân thiện với môi trường",
                  },
                  {
                    title: "An toàn tuyệt đối",
                    description: "Đảm bảo an toàn tuyệt đối cho người sử dụng",
                  },
                ].map((feature, index) => (
                  <div
                    key={index}
                    className="rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`h-10 w-10 ${status.badgeColor} flex flex-shrink-0 items-center justify-center rounded-lg`}
                      >
                        <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                      <div>
                        <h3 className="mb-1 text-lg font-bold text-gray-900">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Info Card */}
            <div className="sticky top-24 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-8 shadow-lg">
              <h3 className="mb-6 text-xl font-bold text-gray-900">Chi Tiết Dự Án</h3>

              <div className="space-y-6">
                {project.location && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-sm font-semibold text-gray-500">Vị trí</div>
                      <div className="font-medium text-gray-900">{project.location}</div>
                    </div>
                  </div>
                )}

                {project.year && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-sm font-semibold text-gray-500">Năm thực hiện</div>
                      <div className="font-medium text-gray-900">{project.year}</div>
                    </div>
                  </div>
                )}

                {project.area && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                      <Ruler className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-sm font-semibold text-gray-500">Diện tích</div>
                      <div className="font-medium text-gray-900">{project.area}</div>
                    </div>
                  </div>
                )}

                {project.client && (
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="mb-1 text-sm font-semibold text-gray-500">Chủ đầu tư</div>
                      <div className="font-medium text-gray-900">{project.client}</div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-gray-300 pt-8">
                <Button
                  size="lg"
                  className={`w-full ${status.badgeColor} rounded-full font-semibold text-white hover:opacity-90`}
                >
                  <Link href="/lien-he">Liên hệ tư vấn</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <Section padding="xl" background="muted">
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="mb-4 text-3xl font-bold text-gray-900 sm:text-4xl">Dự Án Liên Quan</h2>
              <p className="text-lg text-gray-600">Các dự án cùng lĩnh vực có thể bạn quan tâm</p>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {relatedProjects.map((relatedProject) => (
                <Link
                  key={relatedProject.id}
                  href={`/du-an/${relatedProject.id}`}
                  className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={relatedProject.coverImage}
                      alt={relatedProject.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  </div>

                  <div className="p-6">
                    <h3 className="mb-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                      {relatedProject.title}
                    </h3>
                    <p className="line-clamp-2 text-sm text-gray-600">
                      {relatedProject.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* CTA Section */}
      <CTASection
        title="Bạn có dự án tương tự?"
        description="Liên hệ với chúng tôi để được tư vấn miễn phí và nhận báo giá chi tiết cho dự án của bạn."
        buttons={[
          { label: "Liên hệ ngay", href: "/lien-he", variant: "primary" },
          { label: "Xem dự án khác", href: "/du-an", variant: "secondary" },
        ]}
        gradient={`from-${status.color}-600 to-${status.color}-700`}
        background="white"
      />
    </main>
  );
}
