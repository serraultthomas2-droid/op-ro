import { colors, fonts } from "../lib/theme";
import Button from "./Button";

export default function PricingCard({ plan }) {
  return (
    <div
      style={{
        background: plan.highlight ? colors.primary : colors.bgAlt,
        color: plan.highlight ? "#fff" : colors.text,
        border: `1px solid ${plan.highlight ? colors.primary : colors.border}`,
        borderRadius: 14,
        padding: 32,
        flex: "1 1 280px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 20, marginBottom: 8 }}>
        {plan.name}
      </div>
      <div style={{ marginBottom: 16 }}>
        <span style={{ fontSize: 32, fontWeight: 800 }}>{plan.price}</span>
        <span style={{ fontSize: 14, opacity: 0.8 }}>{plan.period}</span>
      </div>
      <p style={{ fontSize: 13, opacity: 0.85, marginBottom: 20 }}>{plan.description}</p>
      <ul style={{ listStyle: "none", padding: 0, marginBottom: 28, flexGrow: 1 }}>
        {plan.features.map((f) => (
          <li key={f} style={{ fontSize: 13, marginBottom: 10, paddingLeft: 18, position: "relative" }}>
            <span style={{ position: "absolute", left: 0 }}>✓</span>
            {f}
          </li>
        ))}
      </ul>
      <Button
        to="/contact"
        variant={plan.highlight ? "outline" : "primary"}
        style={
          plan.highlight
            ? { borderColor: "#fff", color: "#fff" }
            : {}
        }
      >
        {plan.cta}
      </Button>
    </div>
  );
}
