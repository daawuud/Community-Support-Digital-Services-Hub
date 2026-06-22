import { trustIndicators } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function TrustIndicators() {
  return (
    <section className="contentSection" aria-labelledby="trust-title">
      <SectionHeader
        eyebrow="Trust & credibility"
        title="Professional, practical, and inclusive support."
      />
      <div className="cardGrid">
        {trustIndicators.map((item) => {
          const Icon = item.icon;

          return (
            <article className="infoCard" key={item.title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
