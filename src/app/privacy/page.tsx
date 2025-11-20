import LegalLayout from '../legal-layout'

export default function PrivacyPolicy() {
  return (
    <LegalLayout>
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8">Politique de Confidentialité</h1>
        
        <div className="space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
            <p>
              Immo AI ("nous", "notre", ou "nos") s'engage à protéger votre vie privée. Cette Politique de Confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations lorsque vous utilisez notre plateforme SaaS pour agences immobilières.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Informations que nous collectons</h2>
            <p className="mb-2">Nous collectons les informations que vous nous fournissez directement, notamment :</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Informations de compte (nom, adresse e-mail, numéro de téléphone)</li>
              <li>Détails de l'organisation (nom de l'agence, adresse, informations de contact)</li>
              <li>Informations de paiement (traitées de manière sécurisée via Stripe)</li>
              <li>Configuration du chatbot et données de conversation</li>
              <li>Identifiants d'intégration (chiffrés et stockés de manière sécurisée)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. Données collectées via WhatsApp Business API</h2>
            <p className="mb-2">
              Lorsque vous utilisez notre service avec WhatsApp Business API, nous collectons et traitons les données suivantes via l'API Meta :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
              <li><strong className="text-white">Numéro de téléphone WhatsApp</strong> : Identifiant unique de l'utilisateur WhatsApp</li>
              <li><strong className="text-white">Nom du profil</strong> : Nom tel qu'affiché dans WhatsApp (si disponible)</li>
              <li><strong className="text-white">Messages</strong> : Contenu des messages envoyés et reçus via WhatsApp</li>
              <li><strong className="text-white">Métadonnées</strong> : Horodatage des messages, identifiants de conversation</li>
            </ul>
            <p className="mb-2">
              <strong className="text-white">Utilisation des données WhatsApp :</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fournir des réponses automatisées via notre chatbot IA</li>
              <li>Gérer les conversations et l'historique des messages</li>
              <li>Améliorer la qualité de nos services de messagerie</li>
              <li>Générer des leads et suivre les interactions clients</li>
            </ul>
            <p className="mt-4">
              Ces données sont stockées de manière sécurisée et ne sont partagées qu'avec Meta/Facebook conformément aux politiques de l'API WhatsApp Business. Nous respectons les <a href="https://www.whatsapp.com/legal/business-data-processing-terms" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Conditions de traitement des données WhatsApp Business</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Données collectées via Instagram Messaging API</h2>
            <p className="mb-2">
              Lorsque vous utilisez notre service avec Instagram Messaging API, nous collectons et traitons les données suivantes via l'API Meta :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mb-4">
              <li><strong className="text-white">Identifiant Instagram</strong> : ID unique de l'utilisateur Instagram</li>
              <li><strong className="text-white">Nom d'utilisateur</strong> : Nom d'utilisateur Instagram (si disponible)</li>
              <li><strong className="text-white">Messages</strong> : Contenu des messages envoyés et reçus via Instagram Direct</li>
              <li><strong className="text-white">Métadonnées</strong> : Horodatage des messages, identifiants de conversation</li>
            </ul>
            <p className="mb-2">
              <strong className="text-white">Utilisation des données Instagram :</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fournir des réponses automatisées via notre chatbot IA</li>
              <li>Gérer les conversations et l'historique des messages Instagram</li>
              <li>Améliorer la qualité de nos services de messagerie</li>
              <li>Générer des leads et suivre les interactions clients</li>
            </ul>
            <p className="mt-4">
              Ces données sont stockées de manière sécurisée et ne sont partagées qu'avec Meta/Facebook conformément aux politiques de l'API Instagram Messaging. Nous respectons les <a href="https://developers.facebook.com/docs/instagram-api/overview" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Conditions d'utilisation de l'API Instagram</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Partage de données avec Meta/Facebook</h2>
            <p className="mb-2">
              Pour fournir nos services de messagerie via WhatsApp et Instagram, nous partageons certaines données avec Meta (Facebook) conformément à leurs politiques d'API :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Les messages sont transmis via les APIs Meta pour la livraison</li>
              <li>Les métadonnées nécessaires au fonctionnement des webhooks sont partagées</li>
              <li>Nous ne vendons ni ne louons vos données à des tiers</li>
              <li>Le partage est limité au strict nécessaire pour fournir le service</li>
            </ul>
            <p className="mt-4">
              Pour plus d'informations sur la façon dont Meta traite vos données, consultez la <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Politique de Confidentialité de Meta</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Comment nous utilisons vos informations</h2>
            <p className="mb-2">Nous utilisons les informations que nous collectons pour :</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Fournir, maintenir et améliorer nos services</li>
              <li>Traiter les transactions et gérer les abonnements</li>
              <li>Envoyer des notifications techniques et des messages de support</li>
              <li>Répondre à vos commentaires et questions</li>
              <li>Surveiller et analyser les modèles d'utilisation</li>
              <li>Fournir des services de chatbot IA via WhatsApp, Instagram et autres canaux</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Sécurité des données</h2>
            <p>
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos informations personnelles. Tous les identifiants sont chiffrés, et nous utilisons des protocoles sécurisés pour la transmission des données. Cependant, aucune méthode de transmission sur Internet n'est sécurisée à 100%.
            </p>
            <p className="mt-4">
              <strong className="text-white">Mesures de sécurité spécifiques :</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Chiffrement des identifiants d'intégration (WhatsApp, Instagram, etc.)</li>
              <li>Utilisation de HTTPS pour toutes les communications</li>
              <li>Stockage sécurisé des données dans Cloudflare D1</li>
              <li>Authentification JWT pour l'accès aux services</li>
              <li>Accès restreint aux données sensibles</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Conservation des données</h2>
            <p>
              Nous conservons vos informations tant que votre compte est actif ou selon les besoins pour fournir les services. Vous pouvez demander la suppression de vos données à tout moment en nous contactant.
            </p>
            <p className="mt-4">
              <strong className="text-white">Conservation des données WhatsApp/Instagram :</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Les messages sont conservés pour fournir l'historique des conversations</li>
              <li>Vous pouvez supprimer vos conversations à tout moment depuis votre compte</li>
              <li>Les données sont supprimées conformément aux politiques de Meta</li>
              <li>En cas de suppression de compte, toutes les données associées sont supprimées</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. Vos droits</h2>
            <p className="mb-2">Vous avez le droit de :</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Accéder à vos informations personnelles</li>
              <li>Corriger les données inexactes</li>
              <li>Demander la suppression de vos données</li>
              <li>Vous opposer au traitement de vos données</li>
              <li>Exporter vos données</li>
              <li>Retirer votre consentement à tout moment</li>
            </ul>
            <p className="mt-4">
              <strong className="text-white">Droits spécifiques pour WhatsApp/Instagram :</strong>
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Vous pouvez désactiver l'intégration WhatsApp/Instagram depuis votre compte</li>
              <li>Vous pouvez demander la suppression de vos conversations</li>
              <li>Vous pouvez exporter vos données de conversation</li>
              <li>Vous pouvez contacter Meta directement concernant vos données via leurs APIs</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Conformité RGPD et réglementations</h2>
            <p className="mb-2">
              Nous nous conformons au Règlement Général sur la Protection des Données (RGPD) et aux autres réglementations applicables en matière de protection des données :
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Base légale : Consentement et exécution d'un contrat</li>
              <li>Droit à l'oubli : Suppression des données sur demande</li>
              <li>Portabilité des données : Export au format standard</li>
              <li>Transparence : Information claire sur l'utilisation des données</li>
              <li>Minimisation : Collecte uniquement des données nécessaires</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Cookies et technologies de suivi</h2>
            <p>
              Nous utilisons des cookies et des technologies de suivi similaires pour suivre l'activité sur notre service. Pour plus d'informations, consultez notre <a href="/legal" className="text-blue-400 hover:underline">Politique des Cookies</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Modifications de cette politique</h2>
            <p>
              Nous pouvons modifier cette Politique de Confidentialité de temps à autre. Nous vous informerons de tout changement matériel en publiant la nouvelle politique sur cette page et en mettant à jour la date de "Dernière mise à jour".
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">13. Nous contacter</h2>
            <p className="mb-2">
              Si vous avez des questions concernant cette Politique de Confidentialité, veuillez nous contacter :
            </p>
            <ul className="list-none space-y-2 ml-4">
              <li><strong className="text-white">Email :</strong> privacy@immo-ai.com</li>
              <li><strong className="text-white">Support :</strong> support@immo-ai.com</li>
              <li><strong className="text-white">Questions WhatsApp/Instagram :</strong> integrations@immo-ai.com</li>
            </ul>
            <p className="mt-4">
              Pour les questions spécifiques concernant le traitement des données par Meta/Facebook, veuillez consulter la <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Politique de Confidentialité de Meta</a> ou contacter directement Meta.
            </p>
          </section>

          <section>
            <p className="text-sm text-gray-500 mt-8">
              Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Cette politique de confidentialité est conforme aux exigences de Meta Developer pour l'utilisation de WhatsApp Business API et Instagram Messaging API.
            </p>
          </section>
        </div>
        </div>
      </div>
    </LegalLayout>
  )
}

