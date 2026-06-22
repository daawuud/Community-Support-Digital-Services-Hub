import FaqAccordion from "@/components/FaqAccordion";
import SectionHeader from "@/components/SectionHeader";

export default function FaqSection() {
  return (
    <section className="contentSection faqSection" id="faq" aria-labelledby="faq-title">
      <SectionHeader
        eyebrow="FAQ"
        title="Common questions before requesting support."
      />
      <FaqAccordion />
    </section>
  );
}
