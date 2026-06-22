import { serviceCategories } from "@/data/site";

export const metadata = {
  title: "Manage Services | Dashboard"
};

export default function ServicesDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Services</h1>
        <p>Supabase-ready management page for service categories and service items.</p>
      </section>
      <section className="dashboardGrid">
        {serviceCategories.map((category) => (
          <article className="dashboardCard" key={category.title}>
            <strong>{category.title}</strong>
            <span>{category.items.join(", ")}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
