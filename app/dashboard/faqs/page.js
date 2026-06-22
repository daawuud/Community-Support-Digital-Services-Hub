import { faqs } from "@/data/faqs";

export const metadata = {
  title: "Manage FAQs | Dashboard"
};

export default function FaqDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>FAQs</h1>
        <p>Supabase-ready management page for FAQ questions and answers.</p>
      </section>
      <section className="dashboardGrid">
        {faqs.map((faq) => (
          <article className="dashboardCard" key={faq.question}>
            <strong>{faq.question}</strong>
            <span>{faq.answer}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
