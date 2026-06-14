import LegalLayout, { prose, h3st, strong, link } from "../../components/LegalLayout";

export default function MentionsLegales() {
  return (
    <LegalLayout title="Mentions légales">
      <p style={prose}>
        Conformément aux dispositions de la loi n°2004-575 du 21 juin 2004 pour la confiance dans
        l'économie numérique, nous vous informons de l'identité des différents intervenants dans le
        cadre de la réalisation et du suivi de ce site.
      </p>

      <h3 style={h3st}>Éditeur du site</h3>
      <p style={prose}>
        <strong style={strong}>Nom :</strong> Serrault Thomas (Opéro)<br />
        <strong style={strong}>Adresse :</strong> Meyzieu, 69330, France<br />
        <strong style={strong}>Email :</strong> serraultthomas2@gmail.com<br />
        <strong style={strong}>Statut :</strong> Entrepreneur individuel
      </p>

      <h3 style={h3st}>Hébergement</h3>
      <p style={prose}>
        <strong style={strong}>Frontend :</strong> Vercel Inc. — 340 Pine Street, Suite 701, San
        Francisco, CA 94104, États-Unis — <a href="https://vercel.com" target="_blank" rel="noreferrer" style={link}>vercel.com</a>
      </p>

      <h3 style={h3st}>Propriété intellectuelle</h3>
      <p style={prose}>
        L'ensemble du contenu de ce site (structure, textes, graphismes, logiciels) est la propriété
        exclusive de Serrault Thomas. Toute reproduction, représentation ou diffusion, totale ou
        partielle, est interdite sans autorisation préalable.
      </p>

      <h3 style={h3st}>Contact</h3>
      <p style={prose}>
        Pour toute question relative à ce site : <a href="mailto:serraultthomas2@gmail.com" style={link}>serraultthomas2@gmail.com</a>
      </p>
    </LegalLayout>
  );
}
