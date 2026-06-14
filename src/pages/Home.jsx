import Section from "../components/Section";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import { colors, fonts } from "../lib/theme";
import { products } from "../lib/catalog";

const reasons = [
  {
    title: "Simple",
    text: "Des outils pensés pour un seul métier, sans fonctionnalités inutiles. Pris en main en quelques minutes.",
  },
  {
    title: "Augmenté par l'IA",
    text: "L'intelligence artificielle automatise les tâches répétitives pour vous faire gagner du temps chaque jour.",
  },
  {
    title: "Pensé pour votre secteur",
    text: "Chaque produit cible un métier précis et résout un problème concret, pas un logiciel généraliste de plus.",
  },
];

export default function Home() {
  return (
    <>
      <Section style={{ textAlign: "center", paddingTop: 80 }}>
        <div
          style={{
            display: "inline-block",
            background: colors.bgSoft,
            color: colors.primary,
            fontSize: 12,
            fontWeight: 700,
            padding: "6px 14px",
            borderRadius: 20,
            marginBottom: 24,
            letterSpacing: 0.5,
          }}
        >
          AGENCE DE MICRO-SAAS IA
        </div>
        <h1
          style={{
            fontFamily: fonts.heading,
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.25,
            margin: "0 0 20px",
            color: colors.text,
          }}
        >
          Des outils simples,
          <br />
          pensés pour <span style={{ color: colors.primary }}>votre métier</span>
        </h1>
        <p style={{ fontSize: 16, color: colors.textMuted, maxWidth: 520, margin: "0 auto 32px" }}>
          Opéro développe des micro-SaaS IA nichés pour les TPE/PME françaises :
          suivi d'heures, facturation, rentabilité, et bien plus selon votre secteur.
        </p>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          <Button to="/catalogue">Voir le catalogue</Button>
          <Button to="/contact" variant="outline">Demander une démo</Button>
        </div>
      </Section>

      <Section style={{ background: colors.bgAlt, borderTop: `1px solid ${colors.border}`, borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: colors.primary, letterSpacing: 1, marginBottom: 8 }}>
            NOTRE CATALOGUE
          </div>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 28, fontWeight: 800, margin: 0, color: colors.text }}>
            Un outil par métier
          </h2>
        </div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <Button to="/catalogue" variant="outline">Voir tout le catalogue</Button>
        </div>
      </Section>

      <Section>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 28, fontWeight: 800, margin: 0, color: colors.text }}>
            Pourquoi Opéro
          </h2>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "center" }}>
          {reasons.map((r) => (
            <div key={r.title} style={{ flex: "1 1 280px", textAlign: "center" }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 800, marginBottom: 10, color: colors.text }}>
                {r.title}
              </h3>
              <p style={{ fontSize: 14, color: colors.textMuted }}>{r.text}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
