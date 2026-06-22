import { Languages, Mail, UserRound } from "lucide-react";
import { languages, profileHighlights, siteConfig } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function PartnerProfile() {
  return (
    <section className="partnerSection" aria-labelledby="partner-title">
      <div className="profileCard">
        <div className="profileAvatar" aria-hidden="true">
          <UserRound size={58} />
        </div>
        <h3>Daud Mohamed</h3>
        <p>Community support, education, translation, digital literacy, technology, and website development.</p>
        <div className="profileLanguages">
          <Languages size={18} aria-hidden="true" />
          <span>English, Somali, Arabic prepared</span>
        </div>
        <a className="profileCta" href={siteConfig.requestSupportPath}>
          <Mail size={17} aria-hidden="true" />
          Request Support
        </a>
      </div>

      <div className="partnerCopy">
        <SectionHeader
          eyebrow="Meet your community support partner"
          title="My name is Daud Mohamed."
          text="I provide practical support in community services, education, translation, digital literacy, technology, and website development."
        />
        <p>
          My goal is to help individuals, families, newcomers, seniors, students,
          community organizations, and people with disabilities access information,
          build skills, navigate services, and use technology with confidence.
        </p>
        <p>
          I believe everyone deserves access to clear information, practical support,
          and learning opportunities regardless of language, background, age, or ability.
        </p>
        <div className="highlightGrid">
          {profileHighlights.map((highlight) => (
            <span key={highlight}>{highlight}</span>
          ))}
        </div>
        <div className="languageMiniList">
          {languages.map((language) => (
            <span key={language.code}>
              {language.name}: {language.status}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
