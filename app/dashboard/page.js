import MainMenu from "@/components/MainMenu";
import { adminSections, dashboardWidgets } from "@/data/site";

export const metadata = {
  title: "Dashboard | Community Support & Digital Services Hub"
};

export default function DashboardPage() {
  return (
    <main className="dashboardShell">
      <MainMenu />
      <section className="dashboardHeader">
        <p className="eyebrow compact">Admin dashboard</p>
        <h1>Manage services, testimonials, FAQs, requests, and messages.</h1>
        <p>
          This scaffold is prepared for Supabase-backed content management. Connect
          authentication before exposing it publicly.
        </p>
      </section>
      <section className="dashboardWidgets" aria-label="Dashboard widgets">
        {dashboardWidgets.map((widget) => {
          const Icon = widget.icon;

          return (
            <article className="widgetCard" key={widget.label}>
              <Icon size={22} aria-hidden="true" />
              <strong>{widget.value}</strong>
              <span>{widget.label}</span>
            </article>
          );
        })}
      </section>
      <section className="dashboardGrid" aria-label="Dashboard sections">
        {adminSections.map((section) => (
          <a className="dashboardCard" href={section.href} key={section.title}>
            <strong>{section.title}</strong>
            <span>{section.description}</span>
          </a>
        ))}
      </section>
    </main>
  );
}
