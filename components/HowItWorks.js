import { supportSteps } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function HowItWorks() {
  return (
    <section className="processSection" aria-labelledby="process-title">
      <SectionHeader
        eyebrow="How it works"
        title="How support works from first request to follow-up."
      />
      <div className="processGrid">
        {supportSteps.map((step) => {
          const Icon = step.icon;

          return (
            <article className="processCard" key={step.title}>
              <span>{step.step}</span>
              <Icon size={26} aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
