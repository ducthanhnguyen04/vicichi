import type { Education } from "@/types/experience";
import DayehLogo from "@/assets/Dayeh_University_Seal.svg.webp";
import DaiNamLogo from "@/assets/Logo-DH-Dai-Nam.webp";

export const educationData: Education[] = [
  {
    id: "edu-1",
    degree: "Information Technology",
    institution: "Dai Nam University",
    institutionUrl: "https://dainam.edu.vn/",
    logo: DaiNamLogo,
    location: "Vietnam",
    startDate: "2022",
    endDate: "2025",
    description: "",
  },
  {
    id: "edu-2",
    degree: "Computer Science",
    institution: "Dayeh University",
    institutionUrl: "https://www.dyu.edu.tw/",
    logo: DayehLogo,
    location: "Taiwan",
    startDate: "2025",
    endDate: "Currently",
    description: "",
  },
];
