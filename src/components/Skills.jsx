import { FaNodeJs } from "react-icons/fa";
import {
  SiBootstrap, SiCss, SiExpress, SiFirebase, SiGit, SiGithub, SiHtml5, SiJavascript, SiKotlin, SiMongodb,
  SiNextdotjs, SiPostgresql, SiReact, SiRedux, SiSass, SiShopify, SiSupabase, SiTailwindcss, SiTypescript, SiVercel,
} from "react-icons/si";

const groups = {
  Frontend: [
    ["React", SiReact, "#0A7EA4"], ["Next.js", SiNextdotjs, "#000"], ["JavaScript", SiJavascript, "#B59A00"],
    ["TypeScript", SiTypescript, "#3178C6"], ["Redux", SiRedux, "#764ABC"], ["Tailwind CSS", SiTailwindcss, "#0891B2"],
    ["Sass", SiSass, "#CC6699"], ["Bootstrap", SiBootstrap, "#7952B3"], ["HTML5", SiHtml5, "#E34F26"], ["CSS3", SiCss, "#1572B6"],
  ],
  "Backend and data": [
    ["Node.js", FaNodeJs, "#3C873A"], ["Express", SiExpress, "#000"], ["MongoDB", SiMongodb, "#3FA037"],
    ["PostgreSQL", SiPostgresql, "#4169E1"], ["Supabase", SiSupabase, "#249361"], ["Firebase", SiFirebase, "#DD6B00"],
  ],
  "Tools and platforms": [
    ["Git", SiGit, "#F05032"], ["GitHub", SiGithub, "#000"], ["Vercel", SiVercel, "#000"],
    ["Shopify", SiShopify, "#5E8E3E"], ["Kotlin", SiKotlin, "#7F52FF"],
  ],
};

export default function Skills() {
  return (
    <div className="space-y-8">
      {Object.entries(groups).map(([group, items]) => (
        <div key={group}>
          <h3 className="mb-3 font-poppins font-semibold text-gray-800">{group}</h3>
          <ul className="flex flex-wrap gap-3">
            {items.map(([name, Icon, color]) => (
              <li key={name} className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2.5 text-sm font-medium shadow-sm">
                <Icon aria-hidden="true" className="text-xl" style={{ color }} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
