import { Metadata } from "next";
import Image from "next/image";
import { Calendar, User, Newspaper } from "lucide-react";
import { generateMetadata as generateSEOMetadata } from "@/utils/seo";
import { Section } from "@/components/layout/section";
import { CTASection } from "@/components/shared";

export const metadata: Metadata = generateSEOMetadata({
  title: "Tin tức Công ty Xây dựng Nguyễn Duy",
  description:
    "Cập nhật những tin tức, bài viết mới nhất về các dự án, xu hướng ngành xây dựng, và những sự kiện quan trọng.",
  keywords: ["tin tức", "bài viết", "nguyễn duy", "xây dựng", "công viên nước"],
  canonical: "https://nguyenduy.com.vn/tin-tuc",
});

const articles = [
  {
    id: "1",
    title: "Xu hướng thiết kế công viên nước 2024",
    excerpt:
      "Khám phá những xu hướng mới nhất trong thiết kế công viên nước, từ công nghệ hiện đại đến thiết kế sinh thái.",
    category: "Thiết kế",
    author: "Nguyễn Văn A",
    date: "2024-08-01",
    readTime: "5 phút",
    image: "/images/services/waterpark-hero.jpg",
  },
  {
    id: "2",
    title: "Hoàn thành dự án Waterpark Saigon",
    excerpt:
      "Công ty Xây dựng Nguyễn Duy vinh dự hoàn thành dự án Waterpark Saigon với quy mô lớn và tiêu chuẩn quốc tế.",
    category: "Dự án",
    author: "Nguyễn Văn B",
    date: "2024-07-15",
    readTime: "4 phút",
    image: "/images/projects/saigon-waterpark/gallery-01.jpg",
  },
  {
    id: "3",
    title: "Bền vững là ưu tiên hàng đầu",
    excerpt:
      "Chúng tôi cam kết phát triển các dự án xây dựng với tính bền vững cao, bảo vệ môi trường cho thế hệ tương lai.",
    category: "Bền vững",
    author: "Trần Thị C",
    date: "2024-07-01",
    readTime: "6 phút",
    image: "/images/services/eco-resort-hero.jpg",
  },
  {
    id: "4",
    title: "Công nghệ 3D trong thiết kế kiến trúc",
    excerpt:
      "Sử dụng công nghệ BIM 3D để tối ưu hóa quy trình thiết kế và thi công các công trình phức tạp.",
    category: "Công nghệ",
    author: "Lê Minh D",
    date: "2024-06-20",
    readTime: "5 phút",
    image: "/images/services/design.jpg",
  },
];

export default function NewsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Section padding="xl" background="transparent" className="pt-32 sm:pt-40">
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
              <Newspaper className="mr-2 h-4 w-4" />
              Tin tức
            </div>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Tin Tức & Bài{" "}
              <span className="relative text-blue-600">
                Viết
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
              Cập nhật những tin tức mới nhất về dự án, công nghệ, và xu hướng ngành xây dựng
            </p>
          </div>
        </div>
      </Section>

      {/* Articles Grid */}
      <Section padding="xl" background="white" className="relative overflow-hidden">
        <div className="space-y-16">
          {/* Header */}
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl lg:text-5xl">
              Bài Viết Mới Nhất
            </h2>
          </div>

          {/* Articles Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {articles.map((article) => (
              <div
                key={article.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute left-4 top-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
                    {article.category}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 p-6">
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <div className="flex items-center space-x-1">
                      <User className="h-3 w-3" />
                      <span>{article.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(article.date).toLocaleDateString("vi-VN")}</span>
                    </div>
                  </div>

                  <h3 className="line-clamp-2 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                    {article.title}
                  </h3>

                  <p className="line-clamp-2 text-sm text-gray-600">{article.excerpt}</p>

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{article.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <CTASection
        title="Đăng ký nhận tin tức mới"
        description="Chúng tôi luôn sẵn sàng tạo những thành công mới với các đối tác. Hãy liên hệ với
                    chúng tôi để biết thêm chi tiết về các dự án sắp tới."
        buttons={[{ label: "Liên hệ để đăng ký", href: "/lien-he", variant: "primary" }]}
        gradient="from-blue-600 to-blue-700"
        background="muted"
      />
    </main>
  );
}
