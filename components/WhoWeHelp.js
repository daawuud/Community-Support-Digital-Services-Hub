import { whoWeHelp } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function WhoWeHelp() {
  return (
    <section className="contentSection" id="who-we-help" aria-labelledby="who-we-help-title">
      <SectionHeader
        eyebrow="Who we help"
        title="Support for people, families, learners, organizations, and businesses."
        text="The service is designed for everyday needs, community access, learning goals, and practical technology support."
      />
      <div className="cardGrid targetGrid">
        {whoWeHelp.map((target) => {
          const Icon = target.icon;

          return (
            <article className="infoCard" key={target.title}>
              <Icon size={26} aria-hidden="true" />
              <h3>{target.title}</h3>
              <p>{target.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
