export const metadata = {
  title: "Contact Messages | Dashboard"
};

export default function ContactMessagesDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Contact Messages</h1>
        <p>
          This page is prepared for general messages once a contact form and
          Supabase table are connected.
        </p>
      </section>
      <section className="dashboardGrid">
        <article className="dashboardCard">
          <strong>No messages connected yet</strong>
          <span>Connect the contact form storage flow before using this page in production.</span>
        </article>
      </section>
    </main>
  );
}
