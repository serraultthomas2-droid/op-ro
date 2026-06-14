import Section from "./Section";
import { colors, fonts } from "../lib/theme";

export const prose = { color: colors.textMuted, fontSize: 14, lineHeight: 1.8, marginBottom: 12 };
export const h2st = { fontFamily: fonts.heading, color: colors.text, fontSize: 20, marginBottom: 10, marginTop: 28 };
export const h3st = { color: colors.text, fontSize: 15, fontWeight: 700, marginBottom: 6, marginTop: 18 };
export const strong = { color: colors.text };
export const link = { color: colors.primary };

export default function LegalLayout({ title, children }) {
  const today = new Date().toLocaleDateString("fr-FR");
  return (
    <Section style={{ paddingTop: 60 }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 8 }}>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 28, fontWeight: 800, color: colors.text, margin: 0 }}>
            {title}
          </h1>
          <span style={{ color: colors.textFaint, fontSize: 12 }}>Dernière mise à jour : {today}</span>
        </div>
        <div style={{ background: colors.bgAlt, border: `1px solid ${colors.border}`, borderRadius: 16, padding: 32 }}>
          {children}
        </div>
      </div>
    </Section>
  );
}
