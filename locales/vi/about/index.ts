const about = {
  title: "Về Tôi",
  intro: "Tôi là ",
  description:
    "Tôi là lập trình viên full-stack với kinh nghiệm thực tế trên nền tảng y tế và sản phẩm AI. Tôi xây dựng tính năng từ đầu đến cuối với Next.js, NestJS, PostgreSQL, Redis và các hệ thống realtime.",
  highlight1: "",
  highlight2: "",
  highlight3: "",
  description2: "",
  what_i_do_title: "Tôi làm gì",
  what_i_do_description: "Những nơi tôi mang lại giá trị nhất cho đội sản phẩm.",
  what_1_title: "Phát triển sản phẩm full-stack",
  what_1_desc:
    "Triển khai tính năng từ đầu đến cuối — giao diện admin Next.js, API NestJS, schema cơ sở dữ liệu và code sẵn sàng cho production.",
  what_2_title: "Tích hợp y tế & AI",
  what_2_desc:
    "Xây dựng luồng bệnh nhân/nhân viên y tế, cảnh báo lâm sàng, phân quyền RBAC và tích hợp với các dịch vụ AI.",
  what_3_title: "Connector & migration dữ liệu",
  what_3_desc:
    "Tiếp nhận, chuẩn hóa, quarantine và migration dữ liệu từ hệ thống khác mà vẫn giữ được khả năng truy vết.",
  skills_title: "Kỹ Năng",
  skills_description: "Các công nghệ tôi làm việc",
  experience_title: "Kinh Nghiệm",
  experience_present: "Hiện tại",
  experience_current: "Hiện tại",
  info_title: "Thông Tin",
  info_role: "Lập trình viên Full-stack @ AI Academy",
  info_phone: "0984 605 263",
  info_dob: "17/10/2004",
  info_email: "hieunv.dev.work@gmail.com",
  info_website: "https://nvhieu.id.vn",
  info_location: "Mỹ Hào, Hưng Yên",
  education_title: "Học Vấn",
  education_school: "Đại học Sư phạm Kỹ thuật Hưng Yên",
  education_period: "Tháng 9/2022 – Tháng 7/2026",
  education_major: "Chuyên ngành: Công nghệ phần mềm",
  education_gpa: "GPA: 3.3 / 4.0",
  experienceItems: [
    {
      year: "11/2025 - {{present}}",
      title: "Lập trình viên Full-stack",
      place: "Công ty cổ phần Viện Trí tuệ Nhân tạo (AI Academy) · Hưng Yên",
      type: "work" as const,
      current: true,
      description:
        "Phát triển frontend admin (Next.js) và backend (NestJS/Prisma/PostgreSQL/Redis) cho SETA Longevity. Xử lý kết nối, chuẩn hóa và migration dữ liệu bệnh nhân/nhân viên y tế từ các cơ sở y tế.",
    },
    {
      year: "09/2025 - 11/2025",
      title: "Thực tập sinh Frontend Developer",
      place: "Công ty cổ phần Công nghệ Xepo",
      type: "work" as const,
      description:
        "Xây dựng module thu thập dữ liệu việc làm, hỗ trợ viết tài liệu kỹ thuật và tham gia thảo luận nội bộ.",
    },
    {
      year: "2022 - 2026",
      title: "Kỹ sư Công nghệ phần mềm",
      place: "Trường Đại học Sư phạm Kỹ thuật Hưng Yên",
      type: "education" as const,
      description:
        "Tốt nghiệp kỹ sư chuyên ngành Công nghệ phần mềm, GPA 3.3 / 4.0. Tập trung vào lập trình full-stack, thiết kế UI/UX và kiến trúc hệ thống.",
    },
  ],
} as const;

export default about;
