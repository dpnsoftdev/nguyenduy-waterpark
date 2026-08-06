import { Service } from "@/types/global";

export const mainServices: Service[] = [
  {
    id: "construction",
    title: "Thi công xây dựng",
    description:
      "Thi công các công trình dân dụng, công nghiệp với chất lượng cao và tiến độ đảm bảo",
    icon: "hammer",
    features: [
      "Thi công nhà ở dân dụng",
      "Xây dựng công trình công nghiệp",
      "Thi công hạ tầng kỹ thuật",
      "Hoàn thiện nội thất",
    ],
    image: "/images/services/construction.jpg",
  },
  {
    id: "design",
    title: "Thiết kế kiến trúc",
    description: "Thiết kế kiến trúc sáng tạo, hiện đại phù hợp với từng nhu cầu và địa hình",
    icon: "drafting-compass",
    features: [
      "Thiết kế kiến trúc dân dụng",
      "Thiết kế cảnh quan",
      "Thiết kế nội thất",
      "Lập hồ sơ pháp lý",
    ],
    image: "/images/services/design.jpg",
  },
  {
    id: "eco-resort",
    title: "Eco Resort",
    description: "Thiết kế và xây dựng khu nghỉ dưỡng sinh thái bền vững, hài hòa với thiên nhiên",
    icon: "leaf",
    features: [
      "Cảnh quan sân vườn sinh thái",
      "Công viên cây xanh đô thị",
      "Khu du lịch sinh thái",
      "Bảo tồn đa dạng sinh học",
    ],
    image: "/images/services/eco-resort-hero.jpg",
  },
  {
    id: "landscape",
    title: "Cảnh quan sân vườn",
    description: "Thiết kế và thi công cảnh quan sân vườn đẹp mắt, hài hòa với thiên nhiên",
    icon: "tree-pine",
    features: ["Thiết kế sân vườn", "Hệ thống tưới tự động", "Trồng cây xanh", "Làm đường đi bộ"],
    image: "/images/services/landscape.jpg",
  },
  {
    id: "waterpark",
    title: "Công viên nước",
    description: "Thiết kế và thi công các khu vui chơi giải trí dưới nước chuyên nghiệp",
    icon: "waves",
    features: ["Hồ bơi tạo sóng", "Máng trượt nước", "Sông lười", "Khu vui chơi trẻ em"],
    image: "/images/services/waterpark.jpg",
  },
  {
    id: "eco-pool",
    title: "Hồ bơi sinh thái",
    description: "Xây dựng hồ bơi sinh thái thân thiện với môi trường, tiết kiệm năng lượng",
    icon: "droplets",
    features: [
      "Hồ bơi tự nhiên",
      "Hệ thống lọc sinh học",
      "Cảnh quan xung quanh",
      "Hệ thống tuần hoàn nước",
    ],
    image: "/images/services/eco-pool.jpg",
  },
];

export const serviceCategories = [
  {
    id: "eco-resort",
    title: "Eco Resort",
    description: "Thiết kế và thi công khu nghỉ dưỡng sinh thái",
    services: [
      {
        id: "landscape-garden",
        title: "Cảnh quan sân vườn",
        description: "Thiết kế và thi công cảnh quan sân vườn cho khu nghỉ dưỡng",
        href: "/eco-resort/canh-quan-san-vuon",
      },
      {
        id: "green-park",
        title: "Công viên cây xanh",
        description: "Xây dựng không gian xanh, thân thiện môi trường",
        href: "/eco-resort/cong-vien-cay-xanh",
      },
      {
        id: "eco-tourism",
        title: "Khu du lịch sinh thái",
        description: "Phát triển khu du lịch sinh thái bền vững",
        href: "/eco-resort/khu-du-lich-sinh-thai",
      },
    ],
  },
  {
    id: "waterpark",
    title: "Công viên nước",
    description: "Thi công các công trình vui chơi giải trí dưới nước",
    services: [
      {
        id: "wave-pool",
        title: "Hồ tạo sóng",
        description: "Thiết kế và thi công hồ bơi tạo sóng chuyên nghiệp",
        href: "/cong-vien-nuoc/ho-tao-song",
      },
      {
        id: "water-slide",
        title: "Máng trượt đa làn",
        description: "Thi công các loại máng trượt nước đa dạng",
        href: "/cong-vien-nuoc/mang-truot-da-lan",
      },
      {
        id: "multi-level-house",
        title: "Nhà liên hoàn",
        description: "Xây dựng khu vui chơi nhiều tầng cho trẻ em",
        href: "/cong-vien-nuoc/nha-lien-hoan",
      },
      {
        id: "lazy-river",
        title: "Sông lười",
        description: "Thi công dòng sông lười thư giãn",
        href: "/cong-vien-nuoc/song-luoi",
      },
    ],
  },
  {
    id: "mountain-lake",
    title: "Hồ và Núi",
    description: "Tạo dựng cảnh quan núi và hồ nhân tạo",
    services: [
      {
        id: "artificial-mountain",
        title: "Núi nhân tạo",
        description: "Thiết kế và thi công núi nhân tạo độc đáo",
        href: "/ho-va-nui/nui-nhan-tao",
      },
      {
        id: "eco-swimming-pool",
        title: "Hồ bơi sinh thái",
        description: "Xây dựng hồ bơi sinh thái tự nhiên",
        href: "/ho-va-nui/ho-boi-sinh-thai",
      },
    ],
  },
];
