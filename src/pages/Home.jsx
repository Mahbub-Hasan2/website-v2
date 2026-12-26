import { HiArrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
import Experience from "../components/Experience.jsx";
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
  <p className="mt-5">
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
            I'm a self-taught developer. I run my own agency,{" "}
            <Link to="/axivy" className="text-primary underline underline-offset-2">
              Axivy
            </Link>
            , and a car accessories store,{" "}
            <Link to="/project/gari-qatar" className="text-primary underline underline-offset-2">
              Gari Qatar
            </Link>
            .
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
          src="/images/mahbub-now.webp"
          alt="Portrait of Munir Uddin Mahbub"
          className="order-first mx-auto w-40 rounded-2xl sm:w-52 md:order-none md:w-72 lg:w-80"
        />
      </section>

      <section className="border-y bg-gray-50 py-10 md:py-14">
        <div className="wrap">
          <SectionHeading title="My Recent Projects" />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <More to="/projects">All projects</More>
        </div>
      </section>

      <section className="wrap pt-10 md:pt-14">
        <SectionHeading title="What I do" />
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          <Services />
          <Video />
        </div>
      </section>

      <section className="wrap py-10 md:py-14">
        <SectionHeading title="Skills" />
        <Skills />
      </section>

      <section className="wrap pb-10 md:pb-14">
        <SectionHeading title="Experience" />
        <Experience />
      </section>

      {posts.length > 0 && (
        <section className="border-y bg-gray-50 py-10 md:py-14">
          <div className="wrap">
            <SectionHeading title="My articles" />
            <PostList posts={posts.slice(0, 3)} heading="h3" />
            <More to="/blogs">All articles</More>
          </div>
        </section>
      )}

      <section className="wrap flex flex-wrap items-center justify-between gap-4 py-8 md:py-10">
        <div>
          <h2 className="font-poppins text-xl font-bold text-gray-900 sm:text-2xl">Contact</h2>
          <p className="mt-1 text-sm text-gray-600">Call or WhatsApp: {profile.phone}</p>
        </div>
        <div className="flex gap-3">
          <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary">
            WhatsApp
          </a>
          <Link to="/contact" className="btn-outline">
            Send a message
          </Link>
        </div>
      </section>
    </>
  );
}
