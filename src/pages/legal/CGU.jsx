import LegalLayout, { prose, h3st } from "../../components/LegalLayout";

export default function CGU() {
  return (
    <LegalLayout title="Conditions Générales d'Utilisation">
      <p style={prose}>
        Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation du
        site Opéro, vitrine de présentation des produits édités par Serrault Thomas.
      </p>

      <h3 style={h3st}>1. Objet</h3>
      <p style={prose}>
        Le site Opéro présente le catalogue des micro-SaaS développés par l'agence, leurs tarifs, et
        permet de prendre contact pour une démonstration ou un devis. Il ne propose pas de service
        applicatif en lui-même : chaque produit du catalogue dispose de ses propres conditions
        d'utilisation.
      </p>

      <h3 style={h3st}>2. Accès au site</h3>
      <p style={prose}>
        L'accès au site Opéro est libre et gratuit pour tout utilisateur disposant d'un accès à
        internet. Aucune inscription n'est nécessaire pour consulter le site.
      </p>

      <h3 style={h3st}>3. Disponibilité du service</h3>
      <p style={prose}>
        Serrault Thomas s'efforce d'assurer la disponibilité du site 24h/24 et 7j/7, sans pouvoir
        garantir une disponibilité absolue. Des interruptions peuvent survenir pour maintenance ou en
        cas de force majeure.
      </p>

      <h3 style={h3st}>4. Limitation de responsabilité</h3>
      <p style={prose}>
        Serrault Thomas ne saurait être tenu responsable des dommages directs ou indirects résultant
        de l'utilisation ou de l'impossibilité d'utiliser le site Opéro.
      </p>

      <h3 style={h3st}>5. Propriété intellectuelle</h3>
      <p style={prose}>
        Le site Opéro, son code source, son design et son contenu sont la propriété exclusive de
        Serrault Thomas. Toute reproduction ou utilisation non autorisée est strictement interdite.
      </p>

      <h3 style={h3st}>6. Modification des CGU</h3>
      <p style={prose}>
        Serrault Thomas se réserve le droit de modifier les présentes CGU à tout moment.
      </p>

      <h3 style={h3st}>7. Droit applicable</h3>
      <p style={prose}>
        Les présentes CGU sont soumises au droit français. En cas de litige, les tribunaux français
        seront seuls compétents.
      </p>
    </LegalLayout>
  );
}
