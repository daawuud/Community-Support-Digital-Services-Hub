import { trustPoints } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function AboutService() {
  return (
    <section className="aboutSection" id="about" aria-labelledby="about-title">
      <div className="aboutImage" aria-hidden="true">
        <img src="/images/community-translation-family.png" alt="" />
      </div>
      <div className="aboutCopy">
        <SectionHeader
          eyebrow="About the service"
          title="Practical support that connects education, language, technology, and community access."
          text="This platform provides practical support services to individuals, families, newcomers, students, seniors, community organizations, and people with disabilities."
        />
        <p>
          Our goal is to help people access information, develop skills, understand services,
          use technology confidently, and connect with available resources.
        </p>
        <p>
          We focus on education, digital literacy, language support, community assistance,
          and technology solutions.
        </p>
        <div className="trustList">
          {trustPoints.map((point) => {
            const Icon = point.icon;

            return (
              <article key={point.title}>
                <Icon size={22} aria-hidden="true" />
                <div>
                  <strong>{point.title}</strong>
                  <span>{point.text}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
