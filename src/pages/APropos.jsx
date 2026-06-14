import Section from "../components/Section";
import { colors, fonts } from "../lib/theme";

export default function APropos() {
  return (
    <Section style={{ paddingTop: 60 }}>
      <div style={{ maxWidth: 640, margin: "0 auto" }}>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 800, margin: "0 0 24px", color: colors.text }}>
          À propos d'Opéro
        </h1>
        <p style={{ fontSize: 15, color: colors.textMuted, marginBottom: 16, lineHeight: 1.7 }}>
          Opéro est une agence qui développe des micro-SaaS IA nichés pour les TPE/PME
          françaises. Plutôt que de proposer un gros logiciel généraliste, nous créons
          des outils simples et rapides à prendre en main, chacun pensé pour résoudre
          un problème concret d'un métier précis.
        </p>
        <p style={{ fontSize: 15, color: colors.textMuted, marginBottom: 16, lineHeight: 1.7 }}>
          Notre premier produit, <strong>GreenTrack</strong>, aide déjà des entreprises
          à suivre leurs heures, gérer leur facturation et calculer la rentabilité de
          leurs projets. D'autres outils, dédiés à d'autres secteurs, sont en cours
          de développement.
        </p>
        <p style={{ fontSize: 15, color: colors.textMuted, lineHeight: 1.7 }}>
          Opéro est édité par Serrault Thomas, entrepreneur individuel basé à
          Meyzieu (69330), France.
        </p>
      </div>
    </Section>
  );
}
