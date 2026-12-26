import PostList from "../components/PostList.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { posts } from "../data/posts.js";
import { pages } from "../data/seo.js";
import usePageMeta from "../lib/usePageMeta.js";

export default function BlogsPage() {
  usePageMeta(pages["/blogs"]);
  return (
    <section className="wrap py-12">
      <SectionHeading as="h1" label="Blog" title="My articles">
        Notes on JavaScript, React and web development, published on Medium.
      </SectionHeading>
      <SocialLinks only={["Medium", "Stack Overflow"]} className="mb-10 justify-center" />
      <PostList posts={posts} />
    </section>
  );
}
