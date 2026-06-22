import { resources } from "@/data/site";

export const metadata = {
  title: "Manage Resources | Dashboard"
};

export default function ResourcesDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Resources</h1>
        <p>Manage resource categories, downloads, and external links.</p>
      </section>
      <section className="dashboardGrid">
        {resources.map((resource) => (
          <article className="dashboardCard" key={resource.title}>
            <strong>{resource.title}</strong>
            <span>{resource.category} - {resource.type}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
