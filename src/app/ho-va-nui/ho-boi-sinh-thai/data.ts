import { ROUTES_IMAGE } from "@/constants";

export const ecoPoolTypes = [
  {
    type: "Natural Pool",
    title: "Hồ Bơi Tự Nhiên Hoàn Toàn",
    description: "Thiết kế mô phỏng hồ nước tự nhiên với cảnh quan xung quanh hoàn toàn xanh",
    image: `${ROUTES_IMAGE.HO_VA_NUI.HO_BOI_SINH_THAI}/gallery-01.jpg`,
    features: [
      "100% thực vật thủy sinh",
      "Không có hóa chất",
      "Cảm giác bơi trong hồ núi",
      "Đa dạng sinh học cao",
    ],
    swimArea: "60-70%",
    regenerationArea: "30-40%",
  },
  {
    type: "Bio Pool",
    title: "Hồ Bơi Sinh Học Hiện Đại",
    description: "Kết hợp giữa công nghệ lọc sinh học hiện đại và thiết kế thẩm mỹ đương đại",
    image: `${ROUTES_IMAGE.HO_VA_NUI.HO_BOI_SINH_THAI}/gallery-02.jpg`,
    features: [
      "Thiết kế hiện đại",
      "Hệ thống lọc tự động",
      "Khu vực bơi rõ ràng",
      "Bảo trì dễ dàng",
    ],
    swimArea: "70-80%",
    regenerationArea: "20-30%",
  },
];

export const filtrationSystem = [
  {
    zone: "Khu vực bơi",
    title: "Swimming Zone",
    description: "Khu vực bơi chính với nước trong suốt như pha lê",
    depth: "1.2-2.5m",
    functions: [
      "Bơi lội và vui chơi",
      "Nước luôn trong suốt",
      "Nhiệt độ ổn định",
      "An toàn tuyệt đối",
    ],
  },
  {
    zone: "Khu vực tái tạo",
    title: "Regeneration Zone",
    description: "Khu vực thực vật thủy sinh lọc nước tự nhiên",
    depth: "0.3-1.0m",
    functions: [
      "Lọc nước sinh học",
      "Hấp thụ chất dinh dưỡng",
      "Sản xuất oxy",
      "Tạo môi trường sống",
    ],
  },
  {
    zone: "Khu vực cảnh quan",
    title: "Landscape Zone",
    description: "Khu vực cây thủy sinh tạo cảnh quan và lọc nước",
    depth: "0.1-0.5m",
    functions: ["Tạo cảnh quan đẹp", "Lọc bước đầu", "Thu hút động vật", "Điều hòa nhiệt độ"],
  },
];

export const aquaticPlants = [
  {
    category: "Thực vật nổi",
    plants: [
      { name: "Súng", function: "Hấp thụ nitrat mạnh" },
      { name: "Bèo tai chuột", function: "Lọc nước nhanh" },
      { name: "Lục bình", function: "Làm đẹp mặt nước" },
    ],
  },
  {
    category: "Thực vật chìm",
    plants: [
      { name: "Cỏ tảo", function: "Sản xuất oxy" },
      { name: "Rong đuôi cáo", function: "Ổn định pH" },
      { name: "Cỏ nước", function: "Hấp thụ phosphat" },
    ],
  },
  {
    category: "Thực vật bờ",
    plants: [
      { name: "Cỏ lau", function: "Lọc cơ học" },
      { name: "Cây sậy", function: "Ổn định bờ" },
      { name: "Hoa loa kèn", function: "Tạo cảnh quan" },
    ],
  },
];

export const operationalAdvantages = [
  "Chi phí vận hành thấp hơn 60% so với hồ bơi thông thường",
  "Không cần mua và sử dụng hóa chất định kỳ",
  "Hệ thống tự làm sạch, ít bảo trì hơn",
  "Tiết kiệm năng lượng nhờ tuần hoàn tự nhiên",
  "Tuổi thọ cao, có thể sử dụng 30+ năm",
  "Tăng giá trị bất động sản đáng kể",
];

export const technicalSpecs = [
  {
    category: "Thông số thiết kế",
    specs: [
      { label: "Diện tích tối thiểu", value: "80 m²" },
      { label: "Diện tích tối đa", value: "2000 m²" },
      { label: "Độ sâu khu bơi", value: "1.2-2.5 m" },
      { label: "Độ sâu khu lọc", value: "0.3-1.0 m" },
    ],
  },
  {
    category: "Hệ thống lọc sinh học",
    specs: [
      { label: "Thể tích lọc", value: "30-40% tổng thể tích" },
      { label: "Tuần hoàn nước", value: "1-2 lần/ngày" },
      { label: "Công suất bơm", value: "0.5-3 kW" },
      { label: "Hiệu suất lọc", value: "95-99%" },
    ],
  },
  {
    category: "Chất lượng nước",
    specs: [
      { label: "Độ trong", value: "2-3 m" },
      { label: "pH ổn định", value: "7.0-7.8" },
      { label: "Nhiệt độ", value: "18-28°C" },
      { label: "Vi sinh vật", value: "An toàn hoàn toàn" },
    ],
  },
];

export const seasonalCare = [
  {
    season: "Mùa xuân",
    activities: [
      "Làm sạch lá cây rụng mùa đông",
      "Kiểm tra và khởi động hệ thống",
      "Trồng bổ sung thực vật mới",
      "Điều chỉnh pH nước",
    ],
  },
  {
    season: "Mùa hè",
    activities: [
      "Kiểm tra chất lượng nước hàng tuần",
      "Cắt tỉa thực vật thủy sinh",
      "Bổ sung nước do bốc hơi",
      "Kiểm tra hệ thống tuần hoàn",
    ],
  },
  {
    season: "Mùa thu",
    activities: [
      "Dọn lá cây rụng hàng ngày",
      "Chuẩn bị cho mùa đông",
      "Giảm thức ăn cho cá (nếu có)",
      "Kiểm tra thiết bị bảo ôn",
    ],
  },
  {
    season: "Mùa đông",
    activities: [
      "Bảo vệ thực vật khỏi lạnh",
      "Giảm tần suất tuần hoàn",
      "Kiểm tra độ đóng băng",
      "Bảo trì thiết bị",
    ],
  },
];
