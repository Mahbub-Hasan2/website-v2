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
  <p className="mt-10 text-center">
    <Link to={to} className="btn-outline">
      {children} <HiArrowRight aria-hidden="true" />
    </Link>
  </p>
);

export default function Home() {
  usePageMeta(pages["/"]);
  return (
    <>
      <section className="wrap grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
        <div className="text-center md:text-left">
          <p className="font-poppins text-xl font-semibold text-[#C93A12]">Hello, I'm</p>
          <h1 className="mt-1 font-poppins text-4xl font-bold text-gray-900 lg:text-5xl">{profile.name}</h1>
          <p className="mt-3 font-poppins text-lg font-semibold text-gray-800">
            Full-stack web developer from <span className="text-purple-700">Bangladesh</span>, living in {profile.location}
          </p>
          <p className="mt-4 text-gray-600">
            I build websites, web apps and online stores with React, Next.js and Node.js. I founded{" "}
            <Link to="/axivy" className="font-semibold text-primary underline underline-offset-2">
              Axivy
            </Link>
            , where I help small businesses in Qatar answer every customer enquiry, and I make my own products too.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link to="/contact" className="btn-primary">
              Contact me
            </Link>
            <Link to="/projects" className="btn-outline">
              See my work
            </Link>
          </div>
          <SocialLinks only={["GitHub", "LinkedIn", "Medium", "YouTube"]} className="mt-6 justify-center md:justify-start" />
        </div>
        <Picture
          priority
          src="/images/mahbub.webp"
          alt="Portrait of Munir Uddin Mahbub"
          className="order-first mx-auto w-64 md:order-none md:w-full md:max-w-md"
        />
      </section>

      <section className="bg-[#F4F7FD] py-16">
        <div className="wrap">
          <SectionHeading label="Projects" title="Things I have built">
            My own products, client work and code from GitHub.
          </SectionHeading>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <More to="/projects">All projects</More>
        </div>
      </section>

      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-[1fr_2fr]">
        <Picture src="/images/axivy-logo.webp" alt="Axivy" className="mx-auto w-64" />
        <div>
          <p className="font-poppins text-sm font-bold uppercase tracking-wide text-gray-500">My agency</p>
          <h2 className="font-poppins text-3xl font-bold text-gray-900">Axivy: every enquiry gets answered</h2>
          <p className="mt-3 text-gray-600">
            Axivy sets up simple websites and WhatsApp enquiry systems for small businesses in Qatar, so every message is
            saved, answered and followed up. It is also the home of Axivy Restaurant OS.
          </p>
          <Link to="/axivy" className="btn-primary mt-5">
            About Axivy
          </Link>
        </div>
      </section>

      <section className="bg-[#F4F7FD] py-16">
        <div className="wrap">
          <SectionHeading label="Services" title="What I do" />
          <div className="grid items-center gap-8 lg:grid-cols-[3fr_2fr]">
            <Services />
            <Video />
          </div>
        </div>
      </section>

      <section className="wrap py-16">
        <SectionHeading label="Skills" title="What I work with" />
        <Skills />
      </section>

      {posts.length > 0 && (
        <section className="bg-[#F4F7FD] py-16">
          <div className="wrap">
            <SectionHeading label="Blog" title="From my blog" />
            <PostList posts={posts.slice(0, 3)} heading="h3" />
            <More to="/blogs">All articles</More>
          </div>
        </section>
      )}

      <section className="bg-primary py-14 text-center text-white">
        <div className="wrap">
          <h2 className="font-poppins text-3xl font-bold">Have a project in mind?</h2>
          <p className="mx-auto mt-3 max-w-xl">Tell me what you need. I read every message myself.</p>
          <Link to="/contact" className="btn mt-6 bg-white text-primary hover:bg-gray-100">
            Contact me
          </Link>
        </div>
      </section>
    </>
  );
}
