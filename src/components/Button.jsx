import { Link } from "react-router-dom";
import { colors } from "../lib/theme";

const base = {
  display: "inline-block",
  fontWeight: 700,
  fontSize: 14,
  padding: "14px 28px",
  borderRadius: 8,
  border: "1.5px solid transparent",
  textAlign: "center",
};

const variants = {
  primary: { background: colors.primary, color: "#fff" },
  outline: { background: "transparent", borderColor: colors.border, color: colors.text },
};

export default function Button({ to, href, variant = "primary", children, style }) {
  const combined = { ...base, ...variants[variant], ...style };
  if (to) return <Link to={to} style={combined}>{children}</Link>;
  if (href) return <a href={href} style={combined} target="_blank" rel="noreferrer">{children}</a>;
  return <button style={{ ...combined, fontFamily: "inherit" }}>{children}</button>;
}
