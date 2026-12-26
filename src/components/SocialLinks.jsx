import { BsGithub, BsInstagram, BsStackOverflow, BsTwitter, BsWhatsapp, BsYoutube } from "react-icons/bs";
import { FaDev, FaFacebookF, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";
import { SiMedium } from "react-icons/si";
import { links, profile } from "../data/site.js";

const items = [
  ["LinkedIn", links.linkedin, FaLinkedinIn, "bg-[#0864C0] text-white"],
  ["GitHub", links.github, BsGithub, "bg-white text-gray-900"],
  ["WhatsApp", profile.whatsapp, BsWhatsapp, "bg-[#25933A] text-white"],
  ["Medium", links.medium, SiMedium, "bg-white text-gray-900"],
  ["DEV Community", links.devto, FaDev, "bg-white text-gray-900"],
  ["YouTube", links.youtube, BsYoutube, "bg-white text-[#FF0000]"],
  ["Stack Overflow", links.stackoverflow, BsStackOverflow, "bg-white text-[#C75B00]"],
  ["Facebook", links.facebook, FaFacebookF, "bg-[#0A6BC4] text-white"],
  ["Twitter", links.twitter, BsTwitter, "bg-[#0F78BF] text-white"],
  ["Instagram", links.instagram, BsInstagram, "bg-[#C13584] text-white"],
  ["Telegram", links.telegram, FaTelegramPlane, "bg-[#1C7FB3] text-white"],
];

export default function SocialLinks({ only, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {items
        .filter(([name]) => !only || only.includes(name))
        .map(([name, href, Icon, color]) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className={`grid h-11 w-11 place-items-center rounded-full border border-gray-200 text-xl shadow-sm transition-transform hover:scale-110 ${color}`}
            >
              <Icon aria-hidden="true" />
            </a>
          </li>
        ))}
    </ul>
  );
}
