import { disclaimer } from "@/data/site";

export default function DisclaimerSection() {
  return (
    <section className="disclaimerSection" aria-label="Service disclaimer">
      <strong>Important service disclaimer</strong>
      <p>{disclaimer}</p>
    </section>
  );
}
