import LegalLayout, { prose, h3st, strong } from "../../components/LegalLayout";
import { colors } from "../../lib/theme";
import { plans } from "../../lib/pricing";

export default function CGV() {
  return (
    <LegalLayout title="Conditions Générales de Vente">
      <p style={prose}>
        Les présentes Conditions Générales de Vente (CGV) s'appliquent à toute souscription à un
        abonnement à un produit du catalogue Opéro entre Serrault Thomas et toute entreprise
        cliente.
      </p>

      <h3 style={h3st}>1. Offres et tarifs</h3>
      <p style={prose}>Les formules proposées sont les suivantes :</p>
      <div style={{ background: colors.bg, border: `1px solid ${colors.border}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, textAlign: "center" }}>
          {plans.map((p) => (
            <div key={p.id} style={{ background: colors.bgAlt, borderRadius: 8, padding: 14, border: `1px solid ${colors.border}` }}>
              <div style={{ color: colors.primary, fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{p.name}</div>
              <div style={{ color: colors.text, fontSize: 16, fontWeight: 700 }}>{p.price}{p.period}</div>
              <div style={{ color: colors.textFaint, fontSize: 11, marginTop: 4 }}>{p.description}</div>
            </div>
          ))}
        </div>
      </div>
      <p style={{ ...prose, fontSize: 12, color: colors.textFaint }}>Tarifs HT. TVA applicable selon la réglementation en vigueur.</p>

      <h3 style={h3st}>2. Modalités de paiement</h3>
      <p style={prose}>
        Le paiement s'effectue mensuellement par virement bancaire ou prélèvement automatique. La
        facture est émise en début de période.
      </p>

      <h3 style={h3st}>3. Durée et résiliation</h3>
      <p style={prose}>
        L'abonnement est sans engagement de durée minimale. La résiliation peut être effectuée à
        tout moment avec un préavis d'un mois.
      </p>

      <h3 style={h3st}>4. Droit de rétractation</h3>
      <p style={prose}>
        Conformément à l'article L221-18 du Code de la consommation, le client professionnel peut
        exercer son droit de rétractation dans un délai de 14 jours à compter de la souscription,
        sauf si le service a déjà été pleinement exécuté avec son accord exprès.
      </p>

      <h3 style={h3st}>5. Médiation</h3>
      <p style={prose}>
        En cas de litige, le client peut recourir à un médiateur de la consommation conformément aux
        articles L611-1 et suivants du Code de la consommation.
      </p>

      <h3 style={h3st}>6. Droit applicable</h3>
      <p style={prose}>
        Les présentes CGV sont soumises au droit français. <strong style={strong}>Pour toute question, contactez serraultthomas2@gmail.com.</strong>
      </p>
    </LegalLayout>
  );
}
