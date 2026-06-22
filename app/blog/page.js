import BlogBrowser from "@/components/BlogBrowser";
import MainMenu from "@/components/MainMenu";

export const metadata = {
  title: "Blog & Knowledge Hub | Community Support & Digital Services Hub"
};

export default function BlogPage() {
  return (
    <main>
      <MainMenu />
      <section className="directoryHero">
        <p className="eyebrow compact">Blog & knowledge hub</p>
        <h1>Guides for community support, government services, education, technology, translation, and digital literacy.</h1>
        <p>
          Search featured posts, categories, tags, and future related knowledge hub articles.
        </p>
      </section>
      <section className="contentSection">
        <BlogBrowser />
      </section>
    </main>
  );
}
