import { colors, fonts } from "../lib/theme";

export default function ProductCard({ product }) {
  const isSoon = product.status === "soon";

  return (
    <div
      style={{
        background: colors.bg,
        border: `1px ${isSoon ? "dashed" : "solid"} ${colors.border}`,
        borderRadius: 12,
        padding: 24,
        flex: "1 1 230px",
        opacity: isSoon ? 0.65 : 1,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 10,
          marginBottom: 16,
          background: isSoon ? colors.border : colors.primary,
        }}
      />
      <div style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: 17, marginBottom: 6 }}>
        {product.name}
      </div>
      <div style={{ fontSize: 12, color: colors.textFaint, marginBottom: 10 }}>{product.tagline}</div>
      <p style={{ fontSize: 13, color: colors.textMuted, marginBottom: 16, flexGrow: 1 }}>
        {product.description}
      </p>
      {product.example && (
        <p style={{ fontSize: 12, color: colors.textFaint, marginBottom: 16, fontStyle: "italic" }}>
          {product.example}
        </p>
      )}
      {isSoon ? (
        <div style={{ fontSize: 13, fontWeight: 700, color: colors.textFaint }}>À venir</div>
      ) : (
        <a href={product.url} target="_blank" rel="noreferrer" style={{ fontSize: 13, fontWeight: 700, color: colors.primary }}>
          Découvrir →
        </a>
      )}
    </div>
  );
}
