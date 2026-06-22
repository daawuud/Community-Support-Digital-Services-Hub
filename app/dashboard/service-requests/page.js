export const metadata = {
  title: "Service Requests | Dashboard"
};

export default function ServiceRequestsDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Service Requests</h1>
        <p>
          This page is prepared for Supabase service request records from the
          `service_requests` table.
        </p>
      </section>
      <section className="dashboardGrid">
        <article className="dashboardCard">
          <strong>No live requests connected yet</strong>
          <span>Connect Supabase and authentication to review incoming support requests.</span>
        </article>
      </section>
    </main>
  );
}
