import LegalLayout, { prose, h3st, strong, link } from "../../components/LegalLayout";

export default function Confidentialite() {
  return (
    <LegalLayout title="Politique de confidentialité">
      <p style={prose}>
        Serrault Thomas, en tant que responsable de traitement, s'engage à protéger la vie privée des
        visiteurs du site Opéro conformément au Règlement Général sur la Protection des Données
        (RGPD – Règlement UE 2016/679).
      </p>

      <h3 style={h3st}>Données collectées</h3>
      <p style={prose}>
        Ce site est une vitrine de présentation : il ne nécessite pas de création de compte. La
        seule donnée personnelle collectée provient du formulaire de contact, à savoir :
      </p>
      <ul style={{ ...prose, paddingLeft: 20 }}>
        <li><strong style={strong}>Données d'identification :</strong> nom, adresse email</li>
        <li><strong style={strong}>Données professionnelles :</strong> nom de l'entreprise (optionnel)</li>
        <li><strong style={strong}>Contenu du message :</strong> le texte de votre demande</li>
      </ul>

      <h3 style={h3st}>Finalité du traitement</h3>
      <p style={prose}>
        Ces données sont utilisées uniquement pour répondre à votre demande de contact, de démo ou
        de devis.
      </p>

      <h3 style={h3st}>Base légale du traitement</h3>
      <p style={prose}>
        Le traitement est fondé sur votre consentement, donné lors de l'envoi du formulaire de
        contact, conformément à l'article 6.1.a du RGPD.
      </p>

      <h3 style={h3st}>Durée de conservation</h3>
      <p style={prose}>
        Les messages envoyés via le formulaire de contact sont conservés le temps nécessaire au
        traitement de votre demande, puis supprimés dans un délai maximum de 12 mois.
      </p>

      <h3 style={h3st}>Destinataires des données</h3>
      <p style={prose}>
        Les données du formulaire de contact sont transmises via le service tiers Formspree (service
        d'emailing), qui agit comme sous-traitant pour acheminer votre message vers notre boîte
        email. Elles ne sont jamais vendues ni transmises à d'autres tiers à des fins commerciales.
      </p>

      <h3 style={h3st}>Transfert hors UE</h3>
      <p style={prose}>
        Le site est hébergé par Vercel (États-Unis) et le formulaire de contact est traité par
        Formspree (États-Unis). Ces transferts sont encadrés par les clauses contractuelles types de
        la Commission Européenne.
      </p>

      <h3 style={h3st}>Vos droits</h3>
      <p style={prose}>Conformément au RGPD, vous disposez des droits suivants :</p>
      <ul style={{ ...prose, paddingLeft: 20 }}>
        <li><strong style={strong}>Droit d'accès :</strong> obtenir une copie de vos données</li>
        <li><strong style={strong}>Droit de rectification :</strong> corriger vos données</li>
        <li><strong style={strong}>Droit à l'effacement :</strong> demander la suppression de vos données</li>
        <li><strong style={strong}>Droit d'opposition :</strong> vous opposer à un traitement</li>
      </ul>
      <p style={prose}>
        Pour exercer ces droits : <a href="mailto:serraultthomas2@gmail.com" style={link}>serraultthomas2@gmail.com</a>
      </p>
      <p style={prose}>
        Vous disposez également du droit d'introduire une réclamation auprès de la{" "}
        <strong style={strong}>CNIL</strong> : <a href="https://www.cnil.fr" target="_blank" rel="noreferrer" style={link}>www.cnil.fr</a>
      </p>

      <h3 style={h3st}>Cookies</h3>
      <p style={prose}>
        Ce site n'utilise aucun cookie de suivi ni cookie publicitaire. Aucune donnée de navigation
        n'est collectée à des fins de profilage.
      </p>
    </LegalLayout>
  );
}
