export const metadata = {
  title: "Appointments | Dashboard"
};

export default function AppointmentsDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Appointments</h1>
        <p>Manage booking requests, preferred dates, contact methods, and confirmation status.</p>
      </section>
      <section className="dashboardGrid">
        <article className="dashboardCard">
          <strong>No appointments connected yet</strong>
          <span>Prepared for the Supabase `appointments` table and email confirmation workflow.</span>
        </article>
      </section>
    </main>
  );
}
