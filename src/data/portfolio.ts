import projectBarangay from "@/assets/project-barangay.jpg";
import projectStockbase from "@/assets/project-stockbase.jpg";
import resumePdf from "@/assets/Aldrin_Mendoza_Resume_Final.pdf";

// WalletFlow is an Android app — paste the AppGeyser download link your QR encodes here.
const WALLET_FLOW_URL = "https://walletflow.vercel.app/";

// The resume PDF is inlined into the single-file build, so it downloads offline.
// Used by the hero button and the mobile menu.
export const resume = {
  file: resumePdf,
  fileName: "Aldrin_Mendoza_Resume_Final.pdf",
};

export const personal = {
  name: "Mendoza Aldrin",
  role: "Aspiring Full Stack Developer",
  program: "BS Information Technology",
  school: "PHINMA Araullo University",
  email: "mendozaaldrin365@gmail.com",
  bio: ["I am an aspiring Full Stack Developer with a passion for creating responsive and user-friendly web and mobile applications. I am actively enhancing my skills in React Js, Python, and Java through various projects and coursework. Eager to apply my knowledge in real-world scenarios and continue growing as a developer."],
};

export interface SkillGroup {
  id: string;
  label: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: ["JavaScript", "TypeScript", "HTML", "CSS", "React", "Tailwind CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    skills: ["Java", "Python", "Node.js", "PHP", "MySQL", "Supabase", "PostgreSQL"],
  },
  {
    id: "tools",
    label: "Tools",
    skills: ["Git", "GitHub", "Vercel"],
  },
];

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image?: string;
  tech: string[];
  features: string[];
  year: string;
  github: string;
  demo: string;
  qr?: boolean;
}

export const projects: Project[] = [
  {
    id: "stockbase",
    title: "StockBase",
    tagline: "Inventory Management System",
    description:
      "Inventory, simplified — products, categories, and stock movements in one clean workspace.",
    image: projectStockbase,
    tech: ["React", "Tailwind CSS", "Supabase", "PostgreSQL"],
    features: [
      "Dashboard with low-stock alerts",
      "Products with auto-generated SKUs",
      "Stock-in, stock-out & adjustments",
      "Admin auth with live updates",
    ],
    year: "2026",
    github: "https://github.com/MrDiende/StockBase",
    demo: "https://stock-base-mauve.vercel.app/",
  },
  {
    id: "barangay-certificates",
    title: "Barangay Certificate Request System",
    tagline: "Online Public Service",
    description:
      "Essential documents without the long wait — request and track barangay certificates online.",
    image: projectBarangay,
    tech: ["React", "JavaScript", "React Router", "Supabase"],
    features: [
      "Online certificate requests",
      "Request status tracking",
      "Resident accounts & records",
      "Admin review dashboard",
    ],
    year: "2026",
    github: "https://github.com/MrDiende/barangay-certificate-request-system",
    demo: "https://barangay-certificate-request-system.vercel.app/",
  },
  {
    id: "walletflow",
    title: "WalletFlow",
    tagline: "Android Mobile App",
    description:
      "Expense tracker for Android, built with HTML & CSS and packaged with AppGeyser — scan to install.",
    tech: ["HTML", "CSS", "JavaScript", "AppGeyser"],
    features: [
      "Income & expense tracking",
      "Balance overview",
      "Installable Android app",
    ],
    year: "2026",
    github: "https://github.com/MrDiende",
    demo: WALLET_FLOW_URL,
    qr: true,
  },
];

export const socials = [
  { label: "GitHub", url: "https://github.com/MrDiende" },
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "Facebook", url: "https://facebook.com" },
  { label: "Instagram", url: "https://instagram.com" },
];
