import Section from "../components/Section";
import PricingCard from "../components/PricingCard";
import { colors, fonts } from "../lib/theme";
import { plans } from "../lib/pricing";

export default function Tarifs() {
  return (
    <Section style={{ paddingTop: 60 }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 800, margin: "0 0 12px", color: colors.text }}>
          Des tarifs simples
        </h1>
        <p style={{ fontSize: 15, color: colors.textMuted, maxWidth: 560, margin: "0 auto" }}>
          Les prix indiqués sont des tarifs de référence. Contactez-nous pour un devis
          adapté à votre entreprise et au nombre d'outils souhaités.
        </p>
      </div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center", alignItems: "stretch" }}>
        {plans.map((p) => (
          <PricingCard key={p.id} plan={p} />
        ))}
      </div>
    </Section>
  );
}
