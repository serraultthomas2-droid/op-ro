import { Link } from "react-router-dom";
import { colors, layout } from "../lib/theme";

const legalLinks = [
  { to: "/legal/mentions-legales", label: "Mentions légales" },
  { to: "/legal/confidentialite", label: "Confidentialité" },
  { to: "/legal/cgu", label: "CGU" },
  { to: "/legal/cgv", label: "CGV" },
];

export default function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${colors.border}`, marginTop: 80 }}>
      <div
        style={{
          maxWidth: layout.maxWidth,
          margin: "0 auto",
          padding: "30px 24px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 16,
          fontSize: 12,
          color: colors.textFaint,
        }}
      >
        <div>© {new Date().getFullYear()} Opéro — Serrault Thomas, Meyzieu (69)</div>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          {legalLinks.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
