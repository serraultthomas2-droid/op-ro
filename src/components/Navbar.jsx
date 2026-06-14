import { Link, NavLink } from "react-router-dom";
import { colors, fonts, layout } from "../lib/theme";

const links = [
  { to: "/catalogue", label: "Catalogue" },
  { to: "/tarifs", label: "Tarifs" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header style={{ borderBottom: `1px solid ${colors.border}`, background: colors.bg }}>
      <div
        style={{
          maxWidth: layout.maxWidth,
          margin: "0 auto",
          padding: layout.pagePadding,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 76,
        }}
      >
        <Link
          to="/"
          style={{
            fontFamily: fonts.heading,
            fontWeight: 800,
            fontSize: 24,
            color: colors.primary,
            letterSpacing: 1,
          }}
        >
          Opéro
        </Link>

        <nav style={{ display: "flex", gap: 28 }}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              style={({ isActive }) => ({
                fontSize: 14,
                fontWeight: 600,
                color: isActive ? colors.primary : colors.text,
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
