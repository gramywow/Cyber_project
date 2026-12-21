/**
 * Tout le texte du site est ici. Modifier ce fichier suffit pour changer le contenu.
 * Le nom « Use Case Factory » est provisoire : il ne décrit plus le produit.
 */

export const site = {
  name: "Use Case Factory",
  title: "Use Case Factory · Chaque alerte arrive qualifiée",
  description:
    "Outil français de qualification des alertes SOC, installé dans votre SI avec un LLM local : verdict, commentaire de clôture et exclusion des faux positifs récurrents. Aucune donnée ne sort de votre SI.",
  cta: "Demander un pilote",
};

export const nav = [
  { href: "#fiche", label: "Un verdict" },
  { href: "#contenu", label: "Fonctionnement" },
  { href: "#souverainete", label: "Souveraineté" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "Questions" },
];

export const hero = {
  headline: ["Chaque alerte", "arrive qualifiée."],
  lead: "Installé dans votre SI et relié à votre SIEM, votre ticketing, votre annuaire et votre CMDB, l'outil qualifie chaque alerte reçue. Vos analystes reçoivent un verdict, un commentaire de clôture prêt à coller et, pour les faux positifs récurrents, l'exclusion à ajouter.",
  secondary: "Voir un verdict",
  pillars: ["Produit français", "LLM local", "Aucune donnée hors de votre SI"],
};

export const problem = {
  heading: "Le flux d'alertes dépasse vos analystes.",
  body: "Chaque alerte demande les mêmes allers-retours : l'annuaire pour le compte, la CMDB pour la machine, le ticketing pour l'historique, puis la rédaction de la clôture. Sur un faux positif récurrent, tout recommence le lendemain.",
  left: "Aujourd'hui",
  right: "Avec l'outil",
  rows: [
    { topic: "Contexte", without: "Cherché à la main dans quatre outils", with: "Rassemblé avec l'alerte" },
    { topic: "Verdict", without: "Construit alerte par alerte", with: "Proposé, avec ses justifications" },
    { topic: "Clôture", without: "Commentaire rédigé à chaque fois", with: "Prêt à copier-coller" },
    { topic: "Faux positifs récurrents", without: "Reviennent chaque jour", with: "Exclusion proposée sur l'alerte" },
    { topic: "Décision", without: "L'analyste", with: "Toujours l'analyste" },
  ],
};

export const anatomy = {
  heading: "Ce que l'outil fait de chaque alerte.",
  body: "Les repères renvoient à l'exemple ci-dessus. L'outil propose ; vos analystes valident, corrigent ou rejettent.",
  parts: [
    { mark: "A", name: "Reçoit l'alerte", text: "Depuis votre SIEM, au fil de l'eau, et prépare le commentaire de clôture." },
    { mark: "B", name: "Interroge l'annuaire", text: "Nature du compte, groupes, privilèges, habitudes de connexion." },
    { mark: "C", name: "Interroge la CMDB", text: "Rôle de la machine, propriétaire, criticité, fenêtres de maintenance." },
    { mark: "D", name: "Relit l'historique", text: "Alertes similaires et la façon dont vos analystes les ont closes." },
    { mark: "E", name: "Rend un verdict", text: "Vrai ou faux positif, niveau de confiance et éléments qui le justifient." },
    { mark: "F", name: "Propose une exclusion", text: "Pour un faux positif récurrent, l'entrée de whitelist à ajouter, activée seulement après validation." },
  ],
};

export const sovereignty = {
  heading: "Rien ne sort de votre SI.",
  body: "L'outil s'installe sur vos serveurs et raisonne avec un LLM local. Vos alertes, vos journaux et votre contexte métier restent chez vous.",
  pillars: [
    { name: "Produit français", text: "Conçu et développé en France." },
    { name: "LLM local", text: "Le modèle tourne sur votre infrastructure. Aucun appel à un service d'IA externe." },
    { name: "Aucune donnée sortante", text: "Aucun log, aucune alerte et aucune information de contexte ne quitte votre SI." },
  ],
  columns: ["Se branche sur", "Ce que l'outil y lit"],
  rows: [
    { source: "SIEM", detail: "Splunk, Sentinel, Elastic, QRadar", reads: "Les alertes" },
    { source: "Ticketing", detail: "Votre outil de gestion des incidents", reads: "L'historique des alertes et de leurs clôtures" },
    { source: "Annuaire", detail: "Active Directory", reads: "Comptes, groupes, privilèges" },
    { source: "CMDB", detail: "Votre référentiel d'actifs", reads: "Rôle, propriétaire et criticité des machines" },
  ],
};

export const audiences = {
  heading: "Pour les SOC qui manquent de bras.",
  items: [
    {
      ref: "SOC",
      name: "SOC interne en sous-effectif",
      text: "Vos analystes passent leurs journées sur des alertes connues. L'outil absorbe le tri et leur rend du temps pour les vraies investigations.",
    },
    {
      ref: "MSSP",
      name: "MSSP",
      text: "Vous traitez le flux de plusieurs clients. Une licence par client géré, avec le contexte propre à chacun.",
    },
  ],
};

export const process = {
  heading: "Du pilote à la production.",
  steps: [
    { name: "Pilote", text: "30 à 60 jours sur un périmètre réduit, dans votre SI." },
    { name: "Mise en service", text: "Installation sur votre serveur, branchement au SIEM, au ticketing, à l'annuaire et à la CMDB." },
    { name: "Qualification", text: "Chaque alerte arrive avec son verdict et son commentaire de clôture." },
    { name: "Vous gardez la main", text: "Vos analystes valident, corrigent ou rejettent. Les exclusions ne s'activent qu'avec leur accord." },
  ],
};

export const pricing = {
  heading: "Un accès annuel, des alertes illimitées.",
  body: "Pas de facturation à l'alerte ni à l'enquête : le prix dépend de la taille de votre équipe. Support et mises à jour sont inclus.",
  columns: ["Formule", "Pour qui"],
  rows: [
    { name: "SOC", who: "Jusqu'à 5 analystes" },
    { name: "SOC étendu", who: "De 6 à 15 analystes" },
    { name: "Grand compte", who: "Au-delà de 15 analystes, ou plusieurs sites" },
    { name: "MSSP", who: "Une licence par client géré" },
  ],
  included: ["Alertes illimitées", "Support", "Mises à jour"],
  extra: ["Pilote, déduit de la première année si vous continuez", "Mise en service"],
  note: "Tarifs communiqués sur demande, avec la proposition de pilote.",
};

export const maker = {
  heading: "Conçu par quelqu'un qui traite les alertes.",
  body: "L'outil est conçu par un analyste SOC senior : vingt ans de détection et de triage d'alertes, sur QRadar, Splunk, Elastic et Cortex. Il fait sur chaque alerte ce qu'un bon analyste fait, sans en sauter une.",
};

export const faq = {
  heading: "Questions fréquentes.",
  items: [
    {
      q: "L'outil clôt-il les alertes tout seul ?",
      a: "Non. Il propose un verdict et un commentaire de clôture. L'analyste valide, corrige ou rejette : rien n'est clos ni exclu sans lui.",
    },
    {
      q: "Mes données quittent-elles mon SI ?",
      a: "Non. L'outil et son LLM tournent sur vos serveurs. Aucun log, aucune alerte et aucune information de contexte n'est envoyé à l'extérieur.",
    },
    {
      q: "Quel matériel faut-il ?",
      a: "Un serveur dans votre SI capable de faire tourner le LLM local. La configuration recommandée vous est communiquée avant le pilote.",
    },
    {
      q: "Avec quels outils fonctionne-t-il ?",
      a: "Splunk, Microsoft Sentinel, Elastic Security et IBM QRadar côté SIEM, Active Directory pour l'annuaire, ainsi que votre ticketing et votre CMDB. Dites-nous lesquels vous utilisez.",
    },
    {
      q: "Y a-t-il une limite d'alertes ?",
      a: "Non. L'accès annuel couvre un volume illimité ; le prix dépend de la taille de votre équipe.",
    },
    {
      q: "Comment l'essayer ?",
      a: "Par un pilote de 30 à 60 jours sur un périmètre réduit, dans votre SI, déduit de la première année si vous continuez.",
    },
  ],
};

export const contact = {
  heading: "Demandez un pilote.",
  body: "Dites-nous quel SIEM vous utilisez et la taille de votre équipe. Nous revenons vers vous pour cadrer un pilote dans votre SI.",
  siemOptions: ["Splunk", "Microsoft Sentinel", "Elastic Security", "IBM QRadar", "Autre"],
  structureOptions: ["SOC interne", "MSSP"],
  teamOptions: ["1 à 5 analystes", "6 à 15 analystes", "Plus de 15 analystes"],
  labels: {
    name: "Nom",
    email: "E-mail professionnel",
    company: "Société",
    siem: "SIEM utilisé",
    structure: "Vous êtes",
    team: "Taille de l'équipe",
    message: "Votre contexte",
    messageHint: "Facultatif",
    submit: "Demander un pilote",
    sending: "Envoi en cours",
  },
  feedback: {
    success: "Demande reçue. Nous vous répondons par e-mail.",
    invalid: "Vérifiez les champs signalés, puis renvoyez la demande.",
    unavailable: "Le formulaire n'est pas encore relié à une boîte de réception. Votre demande n'a pas été envoyée.",
    error: "L'envoi a échoué. Réessayez dans un instant.",
  },
  errors: {
    name: "Indiquez votre nom.",
    email: "Indiquez une adresse e-mail valide.",
    company: "Indiquez votre société.",
  },
};

export const footer = {
  legal:
    "Splunk, Microsoft Sentinel, Active Directory, Elastic et IBM QRadar sont des marques de leurs détenteurs respectifs. Use Case Factory n'est affilié à aucun éditeur.",
};
