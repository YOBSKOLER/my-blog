export type LegalDocument = {
  title: string;
  intro: string;
  sections: { title: string; body: string }[];
};

export const legalDocuments: Record<string, LegalDocument> = {
  confidentialite: {
    title: "Politique de confidentialité",
    intro: "Cette politique explique quelles données Le Carnet collecte, utilise, conserve et protège dans le cadre de son fonctionnement.",
    sections: [
      { title: "Responsable du traitement", body: "L’identité de l’éditeur du Carnet, ses coordonnées postales et son adresse de contact doivent être renseignées avant le lancement public du service." },
      { title: "Données collectées", body: "Le Carnet peut traiter les données fournies lors de la création d’un compte ou du renseignement d’un profil : nom, adresse e-mail, numéro de téléphone, profession, photo, quartiers, contenus publiés et informations nécessaires aux recommandations. Des données techniques liées à l’accès, aux sessions et à la sécurité peuvent également être collectées." },
      { title: "Numéros de téléphone et vérification", body: "Un numéro vérifié peut être distinct d’un numéro publiquement affiché. Le Carnet conserve la preuve de vérification séparément des informations destinées aux autres utilisateurs et ne rend visible que les coordonnées autorisées par leur propriétaire." },
      { title: "Finalités et bases juridiques", body: "Les données servent à créer et sécuriser les comptes, afficher les profils, publier les articles et recommandations, gérer les confirmations, prévenir les abus et assurer le fonctionnement du service. Chaque finalité doit être justifiée par une base appropriée." },
      { title: "Recommandations et réputation", body: "La publication du nom d’un recommandeur, l’affichage du professionnel recommandé et les informations liées aux confirmations peuvent relever de données personnelles. Elles ne doivent être publiées qu’avec les garanties nécessaires." },
      { title: "Durées de conservation", body: "Chaque catégorie de données doit faire l’objet d’une durée de conservation précise, adaptée à sa finalité, puis être supprimée, anonymisée ou archivée dans les conditions prévues par la loi." },
      { title: "Destinataires, sous-traitants et transferts", body: "Les données peuvent être accessibles aux personnes habilitées au fonctionnement du Carnet et à ses prestataires techniques d’hébergement, d’envoi de notifications ou de sécurité. Tout transfert doit être encadré par les garanties adaptées." },
      { title: "Sécurité", body: "Le Carnet utilise des mesures techniques et organisationnelles raisonnables : protection des mots de passe, contrôle des accès, sécurisation des communications, journalisation limitée et gestion des incidents." },
      { title: "Vos droits", body: "Sous réserve des conditions légales applicables, vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité ou l’opposition au traitement de vos données." },
      { title: "Violation de données", body: "En cas d’incident affectant des données personnelles, Le Carnet mettra en œuvre les mesures de confinement, d’évaluation et de notification prévues par la réglementation applicable." },
    ],
  },
  "conditions-generales": {
    title: "Conditions générales d’utilisation",
    intro: "Ces conditions définissent les règles contractuelles applicables à l’inscription et à l’utilisation du Carnet.",
    sections: [
      { title: "Objet et accès", body: "Le Carnet permet de publier des profils professionnels, des articles et des recommandations vérifiables dans le cadre de ses fonctionnalités autorisées." },
      { title: "Compte et sécurité", body: "L’utilisateur fournit des informations exactes, protège ses identifiants et informe Le Carnet de toute utilisation non autorisée de son compte." },
      { title: "Profils et publications", body: "Chaque utilisateur garantit l’exactitude des informations publiées. Les contenus trompeurs, illégaux, menaçants, discriminatoires ou portant atteinte aux droits d’autrui sont interdits." },
      { title: "Recommandations", body: "Une recommandation est une prise de responsabilité nominative fondée sur une expérience réelle déclarée par son auteur. Elle ne constitue ni une garantie absolue de résultat ni une validation officielle." },
      { title: "Confirmation des prestations", body: "Les confirmations doivent être sincères, limitées aux prestations réellement vécues et sans manipulation. Les fausses confirmations et toute tentative de manipuler la réputation sont interdites." },
      { title: "Responsabilités", body: "Le recommandeur répond des déclarations qu’il fait dans les limites prévues par la loi. Le prestataire reste responsable de ses prestations, le client de ses décisions, et Le Carnet de l’exploitation du service." },
      { title: "Comportements abusifs", body: "Sont interdits les recommandations abusives, les conflits personnels transformés en campagnes publiques, les accusations non vérifiées, les usurpations, les pressions et les tentatives de manipulation." },
      { title: "Signalement et modération", body: "Le Carnet prévoit des voies de signalement et de contestation. Il peut demander des informations complémentaires, suspendre temporairement une publication ou prendre une mesure proportionnée." },
      { title: "Suspension et fermeture", body: "Un compte peut être limité, suspendu ou fermé en cas d’infraction, de risque grave, d’atteinte à des tiers ou d’utilisation illicite." },
      { title: "Disponibilité et modifications", body: "Le Carnet peut évoluer pour des raisons techniques ou fonctionnelles. Les changements des conditions seront annoncés avec un délai raisonnable lorsque nécessaire." },
      { title: "Résiliation et litiges", body: "L’utilisateur peut demander la fermeture de son compte sous réserve des obligations de conservation et de sécurité. Les modalités de règlement des litiges et la loi applicable devront être précisées avant le lancement public." },
    ],
  },
  "conditions-pages": {
    title: "Conditions d’utilisation des pages et profils publics",
    intro: "Ces conditions encadrent les pages professionnelles et les espaces publics créés ou gérés par les utilisateurs.",
    sections: [
      { title: "Création et gestion", body: "Une page professionnelle ne peut être créée ou administrée que par une personne habilitée à représenter le professionnel ou l’entité concerné." },
      { title: "Exactitude des informations", body: "Les noms, métiers, services, coordonnées, qualifications et autres informations professionnelles doivent être exacts, actualisés et non trompeurs." },
      { title: "Marques, logos et photographies", body: "L’utilisateur doit disposer de l’autorisation nécessaire pour publier une marque, un logo, une photographie ou toute autre représentation protégée." },
      { title: "Visibilité publique", body: "Une page peut rendre certaines informations visibles publiquement. Les administrateurs doivent s’abstenir de publier des données personnelles sensibles ou confidentielles sans fondement." },
      { title: "Administrateurs", body: "La personne responsable de la page doit contrôler les droits accordés aux autres administrateurs, préserver la sécurité des accès et retirer immédiatement tout accès devenu non autorisé." },
      { title: "Usurpation et fausses entreprises", body: "Il est interdit d’imiter une entreprise, d’attribuer faussement une profession à une personne ou de revendiquer une identité professionnelle qui ne vous appartient pas." },
      { title: "Recommandations attachées à une page", body: "Le professionnel ne peut pas s’approprier une recommandation faite par autrui ni modifier l’identité ou le sens du témoignage du recommandeur." },
      { title: "Signalement et suppression", body: "Toute personne concernée peut signaler une usurpation, une erreur ou une atteinte à ses droits. Le Carnet peut demander des justificatifs, suspendre une page ou supprimer des contenus proportionnellement." },
      { title: "Transfert de propriété", body: "Le transfert d’une page doit faire l’objet d’une vérification permettant d’éviter les détournements d’identité. Les recommandations et historiques attachés à des tiers ne peuvent être réattribués abusivement." },
    ],
  },
  cookies: {
    title: "Politique relative aux cookies",
    intro: "Cette politique décrit les cookies et traceurs susceptibles d’être utilisés sur Le Carnet.",
    sections: [
      { title: "Définition", body: "Un cookie est un petit fichier enregistré par le navigateur. D’autres technologies similaires peuvent conserver des informations nécessaires au fonctionnement ou à la mesure du service." },
      { title: "Cookies strictement nécessaires", body: "Le Carnet peut utiliser des cookies nécessaires aux sessions, à l’authentification, à la sécurité et à la mémorisation des préférences essentielles." },
      { title: "Mesure d’audience", body: "Aucun outil d’audience non essentiel n’est documenté dans cette version. Tout outil ultérieur devra être indiqué ici avant activation." },
      { title: "Publicité et cookies tiers", body: "Aucune publicité personnalisée ni aucun cookie tiers publicitaire n’est déclaré dans la version actuelle." },
      { title: "Consentement", body: "Les traceurs non essentiels soumis au consentement devront être déclenchés séparément, sans case précochée ni refus rendu plus difficile que l’acceptation." },
      { title: "Gestion et retrait", body: "Lorsque des technologies non essentielles sont utilisées, Le Carnet devra proposer une interface permettant d’accepter, de refuser ou de retirer les préférences." },
      { title: "Durées de conservation", body: "Les durées propres à chaque cookie ou traceur doivent être documentées avant leur utilisation et limitées à ce qui est nécessaire." },
      { title: "Contact", body: "Les coordonnées permettant de poser une question sur les cookies devront être publiées avec celles du responsable du traitement avant le lancement public." },
    ],
  },
  copyright: {
    title: "Politique de copyright et de propriété intellectuelle",
    intro: "Cette politique présente les règles applicables au logo, au logiciel, aux contenus publiés et aux œuvres partagées sur Le Carnet.",
    sections: [
      { title: "Éléments appartenant à Le Carnet", body: "Le nom, le logo, le monogramme, l’identité graphique, le logiciel et les éléments propres au Carnet peuvent être protégés par des droits de propriété intellectuelle." },
      { title: "Contenus des utilisateurs", body: "Chaque utilisateur conserve ses droits sur les textes, photographies, œuvres et autres contenus qu’il publie, sous réserve des droits de tiers." },
      { title: "Licence limitée accordée au service", body: "Pour héberger, afficher, sauvegarder, adapter techniquement et distribuer les contenus dans le cadre du service, l’utilisateur peut accorder une licence limitée, non exclusive et révocable." },
      { title: "Interdiction de publication non autorisée", body: "Il est interdit de publier une œuvre, une photographie, un texte ou tout élément protégé sans en avoir obtenu les droits ou autorisations nécessaires." },
      { title: "Signalement d’une atteinte", body: "Toute demande doit permettre d’identifier le contenu concerné, son URL, le droit invoqué, les preuves disponibles et les coordonnées du requérant." },
      { title: "Retrait et contestation", body: "Le Carnet peut suspendre temporairement ou retirer un contenu lorsqu’une atteinte paraît plausible. Toute contestation doit être examinée après vérification proportionnée des éléments." },
    ],
  },
};
