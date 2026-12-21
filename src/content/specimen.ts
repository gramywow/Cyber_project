/**
 * Exemple de verdict affiché en haut de page.
 * Alerte, comptes, machines et historique sont fictifs, inventés pour le site.
 * Le commentaire de clôture est en anglais, comme dans la plupart des SOC.
 */

export type PaneId = "alerte" | "cloture" | "whitelist";

export type Pane = {
  id: PaneId;
  label: string;
  kind: "yaml" | "text";
  footLabel: string;
  footValue: string;
  code: string;
};

export const specimen = {
  ref: "ALT-2026-04817",
  title: "Kerberoasting : rafale de tickets RC4 depuis SRV-SCAN-01",
  verdict: "Faux positif",
  directory: [
    "svc-vulnscan : compte de service",
    "Membre du groupe « Scanners de vulnérabilités »",
    "Aucune connexion interactive connue",
  ],
  cmdb: [
    "SRV-SCAN-01 : scanner de vulnérabilités, production",
    "Propriétaire : équipe Sécurité infrastructure",
    "Fenêtre de scan : lundi, 02:00 à 04:00",
  ],
  history: [
    "14 alertes identiques en 60 jours",
    "Toutes closes en faux positif par vos analystes",
  ],
  verdictDetail: {
    label: "Faux positif, confiance élevée",
    reason: "Activité attendue d'un scan authentifié planifié, dans sa fenêtre habituelle.",
  },
  exclusion: {
    entry: "svc-vulnscan depuis 10.20.4.15, pour 3 mois",
    status: "En attente de validation par un analyste.",
  },
} as const;

export const panes: Pane[] = [
  {
    id: "alerte",
    label: "Alerte reçue",
    kind: "yaml",
    footLabel: "Source",
    footValue: "SIEM, au fil de l'eau",
    code: `# alerte telle que reçue du SIEM
rule:        UC-AD-007 Kerberoasting, rafale RC4
time:        2026-12-21T02:14:37Z
severity:    medium
user:        svc-vulnscan
src_ip:      10.20.4.15
src_host:    SRV-SCAN-01
event_code:  4769
ticket_enc:  0x17 (RC4-HMAC)
services:    37 SPN distincts en 10 minutes`,
  },
  {
    id: "cloture",
    label: "Clôture",
    kind: "text",
    footLabel: "Usage",
    footValue: "À copier-coller dans le ticket si l'analyste valide",
    code: `# commentaire de clôture proposé
Verdict: False positive (expected activity)

RC4 Kerberos service ticket burst (37 SPNs in 10 min)
from svc-vulnscan on SRV-SCAN-01 (10.20.4.15).

- AD: service account of the authenticated
  vulnerability scanner.
- CMDB: SRV-SCAN-01 is the production scanner,
  owned by the Infrastructure Security team.
- Timing matches the weekly scan window
  (Monday 02:00-04:00).
- 14 identical alerts closed as false positive
  in the last 60 days.

No sign of credential abuse. Closed as false positive.`,
  },
  {
    id: "whitelist",
    label: "Whitelist",
    kind: "text",
    footLabel: "Activation",
    footValue: "Seulement après validation par un analyste",
    code: `# entrée proposée pour la table d'exclusion de UC-AD-007
# faux positif récurrent : 14 occurrences en 60 jours
account,src_ip,motif,expire
svc-vulnscan,10.20.4.15,Scan authentifié planifié (SRV-SCAN-01),2027-03-21`,
  },
];
