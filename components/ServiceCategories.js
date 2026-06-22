import { serviceCategories } from "@/data/site";
import SectionHeader from "@/components/SectionHeader";

export default function ServiceCategories() {
  return (
    <section className="contentSection servicesSection" id="services" aria-labelledby="services-title">
      <SectionHeader
        eyebrow="Services"
        title="Clear service categories for community, education, language, and technology needs."
      />
      <div className="serviceCategoryGrid">
        {serviceCategories.map((category) => {
          const Icon = category.icon;

          return (
            <article className="serviceCategory" key={category.title}>
              <div className="categoryHeader">
                <Icon size={28} aria-hidden="true" />
                <h3>{category.title}</h3>
              </div>
              <ul>
                {category.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
