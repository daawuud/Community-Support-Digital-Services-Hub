import { testimonials } from "@/data/testimonials";

export const metadata = {
  title: "Manage Testimonials | Dashboard"
};

export default function TestimonialsDashboardPage() {
  return (
    <main className="dashboardShell">
      <section className="dashboardHeader">
        <p className="eyebrow compact">Dashboard</p>
        <h1>Testimonials</h1>
        <p>Supabase-ready management page for testimonial review and publishing.</p>
      </section>
      <section className="dashboardGrid">
        {testimonials.map((testimonial) => (
          <article className="dashboardCard" key={testimonial.name}>
            <strong>{testimonial.name}</strong>
            <span>{testimonial.quote}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
