import MainMenu from "@/components/MainMenu";
import ResourceBrowser from "@/components/ResourceBrowser";

export const metadata = {
  title: "Resources | Community Support & Digital Services Hub"
};

export default function ResourcesPage() {
  return (
    <main>
      <MainMenu />
      <section className="directoryHero">
        <p className="eyebrow compact">Resource center</p>
        <h1>Search community, government, disability, newcomer, education, language, technology, and math resources.</h1>
        <p>
          This resource center is prepared for downloads, external links, categories,
          filtering, and future admin management.
        </p>
      </section>
      <section className="contentSection">
        <ResourceBrowser />
      </section>
    </main>
  );
}
