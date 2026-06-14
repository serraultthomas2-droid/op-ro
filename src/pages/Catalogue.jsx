import Section from "../components/Section";
import ProductCard from "../components/ProductCard";
import { colors, fonts } from "../lib/theme";
import { products } from "../lib/catalog";

export default function Catalogue() {
  return (
    <Section style={{ paddingTop: 60 }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 800, margin: "0 0 12px", color: colors.text }}>
          Le catalogue Opéro
        </h1>
        <p style={{ fontSize: 15, color: colors.textMuted, maxWidth: 560, margin: "0 auto" }}>
          Chaque produit cible un métier précis et résout un problème concret.
          Découvrez les outils disponibles et ceux à venir.
        </p>
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Section>
  );
}
