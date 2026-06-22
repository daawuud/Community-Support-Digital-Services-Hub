import { impactStats } from "@/data/site";

export default function ImpactStats() {
  return (
    <section className="impactSection" aria-label="Community impact">
      {impactStats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article className="impactCard" key={stat.label}>
            <Icon size={26} aria-hidden="true" />
            <strong>{stat.label}</strong>
          </article>
        );
      })}
    </section>
  );
}
