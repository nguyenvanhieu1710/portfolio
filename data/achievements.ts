export type AchievementCategory =
  | "Honor"
  | "Award"
  | "Certificate"
  | "Career"
  | "Personal";

export type Achievement = {
  year: string;
  title: string;
  titleVi: string;
  category: AchievementCategory;
  description: string;
  descriptionVi: string;
  icon: string;
};

export const achievements: Achievement[] = [
  {
    year: "2024 – 2026",
    title: "Excellent Student",
    titleVi: "Sinh viên Xuất sắc",
    category: "Honor",
    description:
      "Recognized as an Excellent Student for three consecutive academic years (2024–2026).",
    descriptionVi:
      "Được công nhận danh hiệu Sinh viên Xuất sắc trong ba năm học liên tiếp (2024–2026).",
    icon: "star",
  },
  {
    year: "2025",
    title: "Full-stack Developer at AI Academy",
    titleVi: "Lập trình viên Full-stack tại AI Academy",
    category: "Career",
    description:
      "Joined AI Academy as a Full-stack Developer, contributing to SETA Longevity and internal products.",
    descriptionVi:
      "Gia nhập AI Academy với vai trò Lập trình viên Full-stack, đóng góp cho SETA Longevity và các sản phẩm nội bộ.",
    icon: "briefcase",
  },
  {
    year: "2025",
    title: "JavaScript, NodeJS & ReactJS Certification – Tek4",
    titleVi: "Chứng chỉ JavaScript, NodeJS & ReactJS – Tek4",
    category: "Certificate",
    description:
      "Completed JavaScript, NodeJS, and ReactJS certifications on tek4.vn.",
    descriptionVi:
      "Hoàn thành chứng chỉ JavaScript, NodeJS và ReactJS trên tek4.vn.",
    icon: "file-code",
  },
  {
    year: "2024",
    title: "SQL Certification – Code Learn",
    titleVi: "Chứng chỉ SQL – Code Learn",
    category: "Certificate",
    description:
      "Completed SQL certification on codelearn.io, covering database design, queries, and optimization.",
    descriptionVi:
      "Hoàn thành chứng chỉ SQL trên codelearn.io, bao gồm thiết kế cơ sở dữ liệu, truy vấn và tối ưu hóa.",
    icon: "database",
  },
  {
    year: "2023",
    title: "HTML & CSS Certification – F8",
    titleVi: "Chứng chỉ HTML & CSS – F8",
    category: "Certificate",
    description:
      "Completed HTML & CSS certification on fullstack.edu.vn (F8), covering modern web layout and styling.",
    descriptionVi:
      "Hoàn thành chứng chỉ HTML & CSS trên fullstack.edu.vn (F8), bao gồm layout và styling web hiện đại.",
    icon: "code-2",
  },
  {
    year: "2022",
    title: "Python Certification – Tek4",
    titleVi: "Chứng chỉ Python – Tek4",
    category: "Certificate",
    description: "Completed Python certification on tek4.vn.",
    descriptionVi: "Hoàn thành chứng chỉ Python trên tek4.vn.",
    icon: "file-code",
  },
];
