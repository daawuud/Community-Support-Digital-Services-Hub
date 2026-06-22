import { CalendarCheck, Mail, MessageCircle, Video } from "lucide-react";
import DisclaimerSection from "@/components/DisclaimerSection";
import MainMenu from "@/components/MainMenu";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "Contact | Community Support & Digital Services Hub"
};

export default function ContactPage() {
  return (
    <main>
      <MainMenu />
      <section className="contactHero">
        <p className="eyebrow compact">Contact</p>
        <h1>Request community, education, language, or digital support.</h1>
        <p>
          Send a short message with the support you need, your preferred appointment
          time, and whether you prefer online or in-person help.
        </p>
        <div className="contactActions" aria-label="Contact options">
          <a href="#request-form">
            <CalendarCheck size={18} aria-hidden="true" />
            Book Appointment
          </a>
          <a href="#request-form">
            <Video size={18} aria-hidden="true" />
            Free Consultation
          </a>
          <a href="https://wa.me/" target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
          <a href={`mailto:${siteConfig.contactEmail}`}>
            <Mail size={18} aria-hidden="true" />
            Email
          </a>
        </div>
        <p className="videoNote">Future video meeting support is prepared for scheduling workflows.</p>
        <div id="request-form">
          <ServiceRequestForm />
        </div>
      </section>
      <DisclaimerSection />
    </main>
  );
}
