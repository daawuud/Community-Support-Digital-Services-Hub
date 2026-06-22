import { languages } from "@/data/site";

export default function LanguagePrep() {
  return (
    <section className="languageSection" aria-label="Language preparation">
      <div>
        <p className="eyebrow compact">Language preparation</p>
        <h2>Prepared for English, Somali, and Arabic support.</h2>
      </div>
      <div className="languageList">
        {languages.map((language) => (
          <article key={language.name}>
            <strong>{language.name}</strong>
            <span>{language.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
