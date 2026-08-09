import { ROUTES_IMAGE } from "@/constants";

export const mountainTypes = [
  {
    type: "Núi Đá Truyền Thống",
    title: "Phong Cách Á Đông",
    description: "Mô phỏng các dãy núi đá vôi Việt Nam với hình dáng độc đáo và thực vật bản địa",
    image: `${ROUTES_IMAGE.HO_VA_NUI.NUI_NHAN_TAO}/gallery-02.jpg`,
    features: ["Đá vôi tự nhiên", "Thực vật nhiệt đới", "Hang động nhỏ", "Suối nước tự nhiên"],
    suitable: "Resort, công viên, khu đô thị",
    height: "5-30m",
  },
  {
    type: "Núi Đá Hiện Đại",
    title: "Phong Cách Đương Đại",
    description: "Thiết kế hiện đại kết hợp giữa đá tự nhiên và kiến trúc đương đại",
    image: `${ROUTES_IMAGE.HO_VA_NUI.NUI_NHAN_TAO}/gallery-01.jpg`,
    features: [
      "Đá granite cao cấp",
      "Hệ thống LED tích hợp",
      "Thác nước tầng bậc",
      "Khu vực ngồi thư giãn",
    ],
    suitable: "Khách sạn cao cấp, biệt thự",
    height: "3-20m",
  },
];

export const constructionTechniques = [
  {
    technique: "Đúc Bê Tông Tạo Hình",
    description: "Sử dụng khuôn đúc để tạo ra hình dáng núi tự nhiên với chi tiết tinh xảo",
    process: [
      "Thiết kế mô hình 3D chi tiết",
      "Thi công khung thép chịu lực",
      "Đúc bê tông theo từng lớp",
      "Gia công bề mặt giả đá",
    ],
    advantages: [
      "Độ bền cao 50+ năm",
      "Chi phí hợp lý",
      "Thi công nhanh chóng",
      "Tạo hình linh hoạt",
    ],
  },
  {
    technique: "Ghép Đá Tự Nhiên",
    description: "Sử dụng 100% đá tự nhiên được chọn lọc và ghép nối thành núi hoàn chỉnh",
    process: [
      "Chọn lọc đá theo màu sắc",
      "Cắt gọt theo thiết kế",
      "Xếp đá theo tầng từ dưới lên",
      "Hoàn thiện khe nối",
    ],
    advantages: [
      "Vẻ đẹp tự nhiên 100%",
      "Thân thiện môi trường",
      "Độ bền vĩnh cửu",
      "Giá trị thẩm mỹ cao",
    ],
  },
];

export const waterfallIntegration = [
  {
    type: "Thác Đơn Tầng",
    description: "Dòng nước rơi thẳng từ độ cao 3-15m tạo âm thanh trong trẻo",
    specs: ["Độ cao: 3-15m", "Lưu lượng: 5-20m³/h", "Chiều rộng: 0.5-3m"],
    effect: "Tạo điểm nhấn mạnh mẽ",
  },
  {
    type: "Thác Tầng Bậc",
    description: "Nhiều tầng thác nối tiếp nhau tạo cảnh quan phong phú",
    specs: ["Số tầng: 3-8 tầng", "Tổng độ cao: 5-25m", "Lưu lượng: 10-50m³/h"],
    effect: "Cảm giác thư giãn, êm dịu",
  },
  {
    type: "Thác Rèm Nước",
    description: "Dòng nước mỏng như tấm rèm óng ánh dưới ánh sáng",
    specs: ["Chiều rộng: 2-10m", "Độ cao: 2-8m", "Độ mỏng: 2-5cm"],
    effect: "Nghệ thuật ánh sáng nước",
  },
];

export const ecosystemBenefits = [
  {
    benefit: "Vi khí hậu mát mẻ",
    description: "Núi nhân tạo tạo ra vi khí hậu mát mẻ hơn 3-5°C so với khu vực xung quanh",
    impact: "Tiết kiệm năng lượng làm mát",
  },
  {
    benefit: "Hấp thụ ô nhiễm",
    description: "Thực vật trên núi hấp thụ bụi bẩn và các khí độc hại từ không khí",
    impact: "Cải thiện chất lượng không khí",
  },
  {
    benefit: "Giảm tiếng ồn",
    description: "Cấu trúc núi và âm thanh nước chảy che lấp tiếng ồn từ giao thông",
    impact: "Tạo không gian yên tĩnh",
  },
  {
    benefit: "Thu hút sinh vật",
    description: "Môi trường đa dạng thu hút chim, bướm và các loài động vật nhỏ",
    impact: "Tăng đa dạng sinh học",
  },
];

export const technicalSpecs = [
  {
    category: "Thông số thiết kế",
    specs: [
      { label: "Độ cao", value: "3-50 m" },
      { label: "Diện tích mặt bằng", value: "50-500 m²" },
      { label: "Độ dốc tối đa", value: "70-85°" },
      { label: "Trọng lượng tổng", value: "100-2000 tấn" },
    ],
  },
  {
    category: "Vật liệu chính",
    specs: [
      { label: "Đá tự nhiên", value: "Granite, basalt" },
      { label: "Bê tông đặc biệt", value: "C30-C40" },
      { label: "Thép cốt thép", value: "CB300-V, CB400-V" },
      { label: "Chất chống thấm", value: "Polyurethane" },
    ],
  },
  {
    category: "Hệ thống kỹ thuật",
    specs: [
      { label: "Công suất bơm nước", value: "5-50 kW" },
      { label: "Hệ thống tưới", value: "Tự động" },
      { label: "Chiếu sáng", value: "LED RGB" },
      { label: "Hệ thống thoát nước", value: "Trọng lực" },
    ],
  },
];

export const maintenanceGuide = [
  {
    period: "Hàng tuần",
    tasks: [
      "Kiểm tra hệ thống thác nước",
      "Vệ sinh lá cây rụng",
      "Kiểm tra hệ thống tưới",
      "Cắt tỉa cây xanh cần thiết",
    ],
  },
  {
    period: "Hàng tháng",
    tasks: [
      "Bảo dưỡng máy bơm nước",
      "Kiểm tra kết cấu đá",
      "Vệ sinh hệ thống lọc nước",
      "Bón phân cho thực vật",
    ],
  },
  {
    period: "Hàng quý",
    tasks: [
      "Kiểm tra tổng thể kết cấu",
      "Thay thế thiết bị hư hỏng",
      "Đánh giá sức khỏe cây xanh",
      "Cải tiến hệ thống chiếu sáng",
    ],
  },
];
