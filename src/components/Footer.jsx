import { profile } from "../data/site.js";
import Picture from "./Picture.jsx";
import SocialLinks from "./SocialLinks.jsx";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 text-center">
      <div className="wrap py-10">
        <Picture src="/images/avatar-now.webp" alt="" className="mx-auto h-14 w-14 rounded-full" />
        <p className="py-3 font-poppins text-xl font-semibold text-gray-800">{profile.name}</p>
        <SocialLinks className="justify-center" />
      </div>
      <p suppressHydrationWarning className="bg-gray-200 py-4 text-sm font-medium text-gray-700">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  );
}
