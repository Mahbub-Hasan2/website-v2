import { FaNodeJs } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import {
  SiAndroid, SiAxios, SiBootstrap, SiCss, SiExpress, SiFigma, SiFirebase, SiFramer, SiGit, SiGithub, SiGithubactions,
  SiHtml5, SiI18Next, SiJavascript, SiJetpackcompose, SiJsonwebtokens, SiKotlin, SiMongodb, SiMui, SiNetlify,
  SiNextdotjs, SiPostgresql, SiReact, SiReacthookform, SiReactrouter, SiRedis, SiRedux, SiSass, SiShopify, SiStripe,
  SiSupabase, SiSwiper, SiTailwindcss, SiTypescript, SiVercel, SiVite, SiVitest, SiZod,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";

// To add a skill: name, icon (react-icons.github.io/react-icons), color.
const groups = {
  Frontend: [
    ["HTML5", SiHtml5, "#E34F26"], ["CSS3", SiCss, "#1572B6"], ["JavaScript", SiJavascript, "#B59A00"],
    ["TypeScript", SiTypescript, "#3178C6"], ["React", SiReact, "#0A7EA4"], ["Next.js", SiNextdotjs, "#000"],
    ["Redux Toolkit", SiRedux, "#764ABC"], ["RTK Query", SiRedux, "#764ABC"], ["React Router", SiReactrouter, "#CA4245"],
    ["React Hook Form", SiReacthookform, "#D6336C"], ["Tailwind CSS", SiTailwindcss, "#0891B2"], ["Material UI", SiMui, "#007FFF"],
    ["Bootstrap", SiBootstrap, "#7952B3"], ["Sass", SiSass, "#CC6699"], ["Framer Motion", SiFramer, "#0055FF"],
    ["Swiper", SiSwiper, "#0080FF"], ["i18next", SiI18Next, "#26A69A"], ["Axios", SiAxios, "#5A29E4"],
  ],
  Backend: [
    ["Node.js", FaNodeJs, "#3C873A"], ["Express", SiExpress, "#000"], ["REST API", TbApi, "#1266F1"],
    ["MongoDB", SiMongodb, "#3FA037"], ["PostgreSQL", SiPostgresql, "#4169E1"], ["Supabase", SiSupabase, "#249361"],
    ["Firebase", SiFirebase, "#DD6B00"], ["Redis", SiRedis, "#D82C20"], ["JWT", SiJsonwebtokens, "#000"],
    ["Zod", SiZod, "#3068B7"], ["Stripe", SiStripe, "#635BFF"], ["Nodemailer", MdOutlineEmail, "#249361"],
  ],
  "Mobile app": [
    ["Android", SiAndroid, "#2E9E5B"], ["Kotlin", SiKotlin, "#7F52FF"], ["Jetpack Compose", SiJetpackcompose, "#3B7DE0"],
  ],
  Tools: [
    ["Git", SiGit, "#F05032"], ["GitHub", SiGithub, "#000"], ["GitHub Actions", SiGithubactions, "#2088FF"],
    ["VS Code", VscVscode, "#007ACC"], ["Figma", SiFigma, "#F24E1E"], ["Vite", SiVite, "#646CFF"],
    ["Vitest", SiVitest, "#5B8C00"], ["Vercel", SiVercel, "#000"], ["Netlify", SiNetlify, "#0A8F8A"], ["Shopify", SiShopify, "#5E8E3E"],
  ],
};

export default function Skills() {
  return (
    <div className="grid gap-5 md:grid-cols-2 md:gap-8">
      {Object.entries(groups).map(([group, items]) => (
        <div key={group}>
          <h3 className="mb-2 font-poppins text-sm font-semibold text-gray-800 sm:text-base">{group}</h3>
          <ul className="flex flex-wrap gap-1.5 sm:gap-2">
            {items.map(([name, Icon, color]) => (
              <li key={name} className="flex items-center gap-1.5 rounded-md border bg-white px-2 py-1.5 text-xs font-medium shadow-sm sm:px-3 sm:text-sm">
                <Icon aria-hidden="true" className="text-sm sm:text-base" style={{ color }} />
                {name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
