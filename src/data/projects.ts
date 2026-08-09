import { Project } from "@/types/global";

export const featuredProjects: Project[] = [
  {
    id: "vinhomes-grand-park",
    title: "Vinhomes Grand Park - Cảnh quan sân vườn",
    description:
      "Thiết kế và thi công cảnh quan sân vườn cho khu đô thị cao cấp với diện tích 5000m²",
    category: "landscape",
    status: "completed",
    coverImage: "/images/projects/vinhomes-grand-park/cover.jpg",
    images: [
      "/images/projects/vinhomes-grand-park/gallery-01.jpg",
      "/images/projects/vinhomes-grand-park/gallery-02.jpg",
      "/images/projects/vinhomes-grand-park/gallery-03.jpg",
    ],
    location: "Quận 9, TP.HCM",
    year: 2023,
    area: "5,000m²",
    client: "Vinhomes",
  },
  {
    id: "saigon-waterpark",
    title: "Saigon Water Park - Công viên nước",
    description: "Thi công hồ tạo sóng và hệ thống máng trượt cho công viên nước lớn nhất miền Nam",
    category: "waterpark",
    status: "completed",
    coverImage: "/images/projects/saigon-waterpark/cover.jpg",
    images: [
      "/images/projects/saigon-waterpark/gallery-01.jpg",
      "/images/projects/saigon-waterpark/gallery-02.jpg",
      "/images/projects/saigon-waterpark/gallery-03.jpg",
    ],
    location: "Bình Dương",
    year: 2023,
    area: "12,000m²",
    client: "Saigon Tourism",
  },
  {
    id: "eco-resort-dalat",
    title: "Eco Resort Đà Lạt - Resort sinh thái",
    description: "Phát triển khu nghỉ dưỡng sinh thái với hồ bơi tự nhiên và cảnh quan độc đáo",
    category: "eco-resort",
    status: "in-progress",
    coverImage: "/images/projects/eco-resort-dalat/cover.jpg",
    images: [
      "/images/projects/eco-resort-dalat/gallery-01.jpg",
      "/images/projects/eco-resort-dalat/gallery-02.jpg",
    ],
    location: "Đà Lạt, Lâm Đồng",
    year: 2024,
    area: "8,000m²",
    client: "Đà Lạt Tourism",
  },
];

export const completedProjects: Project[] = [
  {
    id: "vinhomes-grand-park",
    title: "Vinhomes Grand Park - Cảnh quan sân vườn",
    description:
      "Thiết kế và thi công cảnh quan sân vườn cho khu đô thị cao cấp với diện tích 5000m²",
    category: "landscape",
    status: "completed",
    coverImage: "/images/projects/vinhomes-grand-park/cover.jpg",
    images: [
      "/images/projects/vinhomes-grand-park/gallery-01.jpg",
      "/images/projects/vinhomes-grand-park/gallery-02.jpg",
      "/images/projects/vinhomes-grand-park/gallery-03.jpg",
    ],
    location: "Quận 9, TP.HCM",
    year: 2023,
    area: "5,000m²",
    client: "Vinhomes",
  },
  {
    id: "saigon-waterpark",
    title: "Saigon Water Park - Công viên nước",
    description: "Thi công hồ tạo sóng và hệ thống máng trượt cho công viên nước lớn nhất miền Nam",
    category: "waterpark",
    status: "completed",
    coverImage: "/images/projects/saigon-waterpark/cover.jpg",
    images: [
      "/images/projects/saigon-waterpark/gallery-01.jpg",
      "/images/projects/saigon-waterpark/gallery-02.jpg",
      "/images/projects/saigon-waterpark/gallery-03.jpg",
    ],
    location: "Bình Dương",
    year: 2023,
    area: "12,000m²",
    client: "Saigon Tourism",
  },
  {
    id: "landmark-81-landscape",
    title: "Landmark 81 - Cảnh quan xung quanh",
    description: "Thiết kế cảnh quan cho khu vực xung quanh tòa nhà cao nhất Việt Nam",
    category: "landscape",
    status: "completed",
    coverImage: "/images/projects/landmark-81/cover.jpg",
    images: [
      "/images/projects/landmark-81/gallery-01.jpg",
      "/images/projects/landmark-81/gallery-02.jpg",
    ],
    location: "Quận 1, TP.HCM",
    year: 2022,
    area: "3,000m²",
    client: "Vinhomes",
  },
];

export const inProgressProjects: Project[] = [
  {
    id: "eco-resort-dalat",
    title: "Eco Resort Đà Lạt - Resort sinh thái",
    description: "Phát triển khu nghỉ dưỡng sinh thái với hồ bơi tự nhiên và cảnh quan độc đáo",
    category: "eco-resort",
    status: "in-progress",
    coverImage: "/images/projects/eco-resort-dalat/cover.jpg",
    images: [
      "/images/projects/eco-resort-dalat/gallery-01.jpg",
      "/images/projects/eco-resort-dalat/gallery-02.jpg",
      "/images/projects/eco-resort-dalat/gallery-03.jpg",
      "/images/projects/eco-resort-dalat/gallery-04.jpg",
    ],
    location: "Đà Lạt, Lâm Đồng",
    year: 2024,
    area: "8,000m²",
    client: "Đà Lạt Tourism",
  },
  {
    id: "phu-quoc-waterpark",
    title: "Phú Quốc Water World - Công viên nước",
    description: "Thi công công viên nước quy mô lớn tại đảo ngọc Phú Quốc",
    category: "waterpark",
    status: "in-progress",
    coverImage: "/images/projects/phu-quoc-waterpark/cover.jpg",
    images: [
      "/images/projects/phu-quoc-waterpark/gallery-01.jpg",
      "/images/projects/phu-quoc-waterpark/gallery-02.jpg",
    ],
    location: "Phú Quốc, Kiên Giang",
    year: 2024,
    area: "15,000m²",
    client: "Phú Quốc Tourism",
  },
];

export const designConsultationProjects: Project[] = [
  {
    id: "nha-trang-eco-resort",
    title: "Nha Trang Eco Resort - Tư vấn thiết kế",
    description: "Tư vấn thiết kế khu nghỉ dưỡng sinh thái ven biển",
    category: "eco-resort",
    status: "design-consultation",
    coverImage: "/images/projects/nha-trang-eco-resort/cover.jpg",
    images: [
      "/images/projects/nha-trang-eco-resort/gallery-01.jpg",
      "/images/projects/nha-trang-eco-resort/gallery-02.jpg",
      "/images/projects/nha-trang-eco-resort/gallery-03.jpg",
      "/images/projects/nha-trang-eco-resort/gallery-04.jpg",
    ],
    location: "Nha Trang, Khánh Hòa",
    year: 2024,
    area: "10,000m²",
    client: "Nha Trang Beach Resort",
  },
  {
    id: "danang-artificial-mountain",
    title: "Đà Nẵng Artificial Mountain - Núi nhân tạo",
    description: "Tư vấn thiết kế núi nhân tạo kết hợp thác nước cho resort cao cấp",
    category: "mountain-lake",
    status: "design-consultation",
    coverImage: "/images/projects/danang-mountain/cover.jpg",
    images: [
      "/images/projects/danang-mountain/gallery-01.jpg",
      "/images/projects/danang-mountain/gallery-02.jpg",
      "/images/projects/danang-mountain/gallery-03.jpg",
      "/images/projects/danang-mountain/gallery-04.jpg",
    ],
    location: "Đà Nẵng",
    year: 2024,
    area: "6,000m²",
    client: "Đà Nẵng Resort Group",
  },
];

export const allProjects = [
  ...completedProjects,
  ...inProgressProjects,
  ...designConsultationProjects,
];

export const projectCategories = [
  {
    id: "all",
    label: "Tất cả dự án",
    count: allProjects.length,
  },
  {
    id: "landscape",
    label: "Cảnh quan sân vườn",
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
];
