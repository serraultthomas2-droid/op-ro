import Section from "../components/Section";
import ContactForm from "../features/contact/ContactForm";
import { colors, fonts } from "../lib/theme";

export default function Contact() {
  return (
    <Section style={{ paddingTop: 60 }}>
      <div style={{ maxWidth: 520, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 800, margin: "0 0 12px", color: colors.text }}>
            Contactez-nous
          </h1>
          <p style={{ fontSize: 15, color: colors.textMuted }}>
            Une question, une démo, un devis ? Écrivez-nous, nous répondons rapidement.
          </p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
