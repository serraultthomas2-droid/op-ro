import { layout } from "../lib/theme";

export default function Section({ children, style, contentStyle }) {
  return (
    <section style={{ padding: "60px 0", ...style }}>
      <div style={{ maxWidth: layout.maxWidth, margin: "0 auto", padding: layout.pagePadding, ...contentStyle }}>
        {children}
      </div>
    </section>
  );
}
