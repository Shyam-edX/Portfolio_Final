import type { IconType } from "react-icons";
import {
  SiBootstrap, SiCss, SiDjango, SiFastapi, SiGit, SiGithub, SiHtml5, SiJavascript,
  SiNextdotjs, SiPython, SiReact, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { FaDatabase } from "react-icons/fa6";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import type { SkillName } from "@/lib/data";

const icons: Record<SkillName, IconType> = {
  Python: SiPython,
  Django: SiDjango,
  FastAPI: SiFastapi,
  "REST API": TbApi,
  SQL: FaDatabase,
  "PostgreSQL" : BiLogoPostgresql,
  React: SiReact,
  "Next.js": SiNextdotjs,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  HTML: SiHtml5,
  CSS: SiCss,
  Bootstrap: SiBootstrap,
  "Tailwind CSS": SiTailwindcss,
  Git: SiGit,
  GitHub: SiGithub,
  Vercel: SiVercel,
  "VS Code": VscVscode,
};

export default function TechIcon({ name }: { name: SkillName }) {
  const Component = icons[name];
  return <Component size={24} aria-hidden="true" className="shrink-0" />;
}
