import { testimonials } from "@/data/testimonials";
import SectionHeader from "@/components/SectionHeader";

export default function TestimonialsSection() {
  return (
    <section className="contentSection" id="testimonials" aria-labelledby="testimonials-title">
      <SectionHeader
        eyebrow="Trust"
        title="Support that feels clear, respectful, and practical."
        text="Testimonials are loaded from reusable data so they can later be managed through the dashboard."
      />
      <div className="testimonialGrid">
        {testimonials.map((testimonial) => (
          <figure className="testimonialCard" key={testimonial.name}>
            <blockquote>{testimonial.quote}</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong>
              <span>{testimonial.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
