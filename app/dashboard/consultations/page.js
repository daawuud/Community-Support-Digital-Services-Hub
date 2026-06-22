export const metadata = {
  title: "Consultations | Dashboard"
};

export default function ConsultationsDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Consultations</h1>
        <p>Manage free consultation requests, meeting preferences, and follow-up status.</p>
      </section>
      <section className="dashboardGrid">
        <article className="dashboardCard">
          <strong>No consultations connected yet</strong>
          <span>Prepared for the Supabase `consultations` table and future video meeting support.</span>
        </article>
      </section>
    </main>
  );
}
