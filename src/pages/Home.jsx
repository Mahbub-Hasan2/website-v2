import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import Picture from "../components/Picture.jsx";
import PostList from "../components/PostList.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import Services from "../components/Services.jsx";
import Skills from "../components/Skills.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import Video from "../components/Video.jsx";
import { posts } from "../data/posts.js";
import { getProject } from "../data/projects.js";
import { pages } from "../data/seo.js";
import { profile } from "../data/site.js";
import usePageMeta from "../lib/usePageMeta.js";

const featured = ["axivy-restaurant-os", "deen-first", "gari-qatar", "zawiyah", "deerparfum", "sahara"].map(getProject);

const More = ({ to, children }) => (
  <p className="mt-6 text-center">
    <Link to={to} className="btn-outline">
      {children} <HiArrowRight aria-hidden="true" />
    </Link>
  </p>
);

export default function Home() {
  usePageMeta(pages["/"]);
  return (
    <>
      <section className="wrap grid items-center gap-5 py-6 md:grid-cols-2 md:gap-8 md:py-12">
        <div className="text-center md:text-left">
          <p className="font-poppins text-sm font-semibold text-[#C93A12] sm:text-base">Hello, I'm</p>
          <h1 className="mt-1 font-poppins text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">{profile.name}</h1>
          <p className="mt-1 font-poppins text-sm sm:text-base font-semibold text-gray-800">
            Full MERN-Stack <span className="text-purple-700">Web Developer</span>
          </p>
          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            {profile.location} · From Bangladesh
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm text-gray-600 md:mx-0">
            Web Design & Development is my passion. My mission is to satisfy every client.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link to="/contact" className="btn-primary">
              Contact me
            </Link>
            <Link to="/projects" className="btn-outline">
              See my work
            </Link>
          </div>
          <SocialLinks only={["GitHub", "LinkedIn", "Medium", "YouTube"]} className="mt-4 justify-center md:justify-start" />
        </div>
        <Picture
          priority
          src="/images/mahbub.webp"
          alt="Portrait of Munir Uddin Mahbub"
          className="order-first mx-auto w-40 sm:w-52 md:order-none md:w-full md:max-w-sm"
        />
      </section>

      <section className="bg-[#F4F7FD] py-10 md:py-14">
        <div className="wrap">
          <SectionHeading label="Projects" title="My Recent Projects" />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <More to="/projects">All projects</More>
        </div>
      </section>

      <section className="wrap flex flex-col items-center gap-4 py-10 text-center sm:flex-row sm:gap-8 sm:text-left md:py-14">
        <Picture src="/images/axivy-logo.webp" alt="Axivy" className="w-32 sm:w-40" />
        <div className="flex-1">
          <h2 className="font-poppins text-lg font-bold text-gray-900 sm:text-2xl">My agency</h2>
          <p className="mt-1 text-sm text-gray-600">Websites and WhatsApp enquiry systems for small businesses in Qatar.</p>
        </div>
        <Link to="/axivy" className="btn-primary">
          About Axivy
        </Link>
      </section>

      <section className="bg-[#F4F7FD] py-10 md:py-14">
        <div className="wrap">
          <SectionHeading label="Services" title="What I do" />
          <div className="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
            <Services />
            <Video />
          </div>
        </div>
      </section>

      <section className="wrap py-10 md:py-14">
        <SectionHeading label="Skills" title="My skills" />
        <Skills />
      </section>

      {posts.length > 0 && (
        <section className="bg-[#F4F7FD] py-10 md:py-14">
          <div className="wrap">
            <SectionHeading label="Blog" title="My articles" />
            <PostList posts={posts.slice(0, 3)} heading="h3" />
            <More to="/blogs">All articles</More>
          </div>
        </section>
      )}

      <section className="bg-primary py-8 text-center text-white md:py-10">
        <div className="wrap flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          <h2 className="font-poppins text-lg font-bold sm:text-2xl">Get in touch</h2>
          <Link to="/contact" className="btn bg-white text-primary hover:bg-gray-100">
            Contact me
          </Link>
        </div>
      </section>
    </>
  );
}
