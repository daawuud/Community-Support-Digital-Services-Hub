import { pricingOptions } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function PricingSection() {
  return (
    <section className="contentSection pricingSection" id="pricing" aria-labelledby="pricing-title">
      <SectionHeader
        eyebrow="Pricing"
        title="Simple starting prices with final quotes based on the support required."
      />
      <div className="pricingGrid">
        {pricingOptions.map((option) => {
          const Icon = option.icon;

          return (
            <article className="priceCard" key={option.service}>
              <Icon size={24} aria-hidden="true" />
              <h3>{option.service}</h3>
              <p>{option.price}</p>
            </article>
          );
        })}
      </div>
      <p className="pricingNote">Final pricing depends on service requirements.</p>
    </section>
  );
}
