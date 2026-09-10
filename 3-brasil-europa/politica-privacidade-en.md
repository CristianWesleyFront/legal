# PRIVACY POLICY

**Version:** 2.0
**Effective Date:** [DATE - FILL IN]
**Last Updated:** [DATE - FILL IN]

> Version for operation in **Brazil + European Union** (including United Kingdom). Covers LGPD, GDPR, UK GDPR, and ePrivacy Directive.

## 1. Data Controller

- **Controller:** Cristian Wesley Correia de Oliveira (natural person, sole developer)
- **Postal address:** [POSTAL ADDRESS - FILL IN]
- **Contact and data subject request channel:** suportccapps@gmail.com
- **Country of establishment:** Brazil
- **EU Representative (GDPR art. 27):** [UNTIL EU REPRESENTATIVE APPOINTED - See `representante-ue.md` in this folder]

Until an EU representative is formally appointed, the Developer acts as the direct contact point for EU data subjects. Formal appointment is a priority before broad EU launch.

**Access structure.** The Developer operates as an independent professional with no employees. Should collaborators be hired, confidentiality agreements and access limitations will apply. This Policy will be updated accordingly.

## 2. Scope

Applies to all Applications published by the Developer. Does not cover third-party services linked throughout this document.

## 3. Definitions (GDPR art. 4 / LGPD art. 5)

- **Personal data:** information relating to an identified or identifiable natural person.
- **Processing:** any operation performed on personal data.
- **Data subject:** you.
- **Controller:** the Developer.
- **Processor / Sub-processor:** third party processing data on behalf of the Controller.

## 4. Data We Collect

### 4.1 Data stored EXCLUSIVELY on your device

All content you create in the Application (text, notes, images, files, settings) resides in local SQLite and file system. The Developer has no access, no backend, no transmission. Uninstalling deletes it.

### 4.2 Telemetry - Google Analytics for Firebase

**IMPORTANT (EU/UK):** Analytics **is activated only after your explicit consent** via a consent banner on first launch (ePrivacy art. 5(3) + GDPR art. 6(1)(a)). Without consent, no Analytics data is collected.

| Field | Example | Purpose |
|---|---|---|
| App Instance ID | SDK identifier | distinguish installations |
| Usage events | screens, clicks, time | UX improvement |
| Device | model, OS, version, language | technical diagnostics |
| Approximate location | country/city from IP | statistics |
| Firebase Installation ID | configuration delivery | operation |

Firebase retention: 14 months. You may withdraw consent at any time in the app settings.

### 4.3 Advertising - Google AdMob

**IMPORTANT (EU/UK):** personalized ads **are served only after your explicit consent** via consent banner (Google User Messaging Platform - UMP - IAB TCF 2.2 framework). Without consent, only non-personalized contextual ads are served.

Ad tech providers used by Google/AdMob (dynamic list): https://support.google.com/admob/answer/9012903

Data processed (with consent):
- Android Advertising ID (AAID)
- IDFA (iOS - with ATT authorized)
- Truncated IP, country, language
- Device model, OS
- Ad interactions

Consent withdrawal: "Privacy preferences" menu in the app.

### 4.4 Subscription management - RevenueCat

RevenueCat, Inc. processes anonymous App User ID, country, currency, product, status, dates. No e-mail or name. Legal basis: contract performance (GDPR art. 6(1)(b); LGPD art. 7 VI).

### 4.5 Purchases and payments

Google Play Billing / Apple StoreKit. Developer does not access card data.

### 4.6 Data we do NOT collect

Login, registration, cloud sync, health, biometrics, precise GPS, contacts, calls, messages.

## 5. Legal Bases (GDPR art. 6 / LGPD art. 7)

| Purpose | GDPR basis | LGPD basis |
|---|---|---|
| Application functionality | Contract (b) | Contract (VI) |
| Aggregate analytics (EU) | Consent (a) | Consent (I) |
| Personalized advertising (EU) | Consent (a) | Consent (I) |
| Contextual advertising (EU, without consent) | Legitimate interest (f) | Legitimate interest (IX) |
| Purchase/subscription processing | Contract (b) | Contract (VI) |
| Improvement and bug fixes | Legitimate interest (f) | Legitimate interest (IX) |
| Legal compliance | Legal obligation (c) | Legal obligation (II) |

## 6. Third-Party Sharing / Sub-processors

| Sub-processor | Purpose | Location | Safeguard |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetry | USA + global | SCCs + EU-US Data Privacy Framework |
| Google LLC (AdMob) | Advertising | USA + global | SCCs + EU-US Data Privacy Framework |
| Google LLC (Play Billing) | Android billing | Global | SCCs |
| Apple Inc. (StoreKit) | iOS billing | Global | SCCs |
| RevenueCat, Inc. | Subscription management | USA | SCCs |

We do not sell, rent, or trade data.

## 7. International Data Transfers

Data from EU data subjects is transferred to the USA and other jurisdictions via the services above. Safeguards:

- **EU-US Data Privacy Framework** (partial adequacy - European Commission Decision 2023/1795 - applicable to Google and RevenueCat).
- **European Commission Standard Contractual Clauses** (Decision 2021/914).

Copies of the clauses may be requested at suportccapps@gmail.com.

## 8. Retention

- On-device data: until you delete.
- Analytics (Firebase): 14 months.
- Ads (Google): per Google policy.
- Subscriptions (RevenueCat + stores): while entitlement active + 5 years (fiscal obligation).
- Data subject requests: 5 years.

## 9. Your Rights (GDPR arts. 15-22 / LGPD art. 18)

### 9.1 Data subjects in the EU / UK

- **Right of access (art. 15):** confirmation and copy of data.
- **Rectification (art. 16):** correction.
- **Erasure / right to be forgotten (art. 17):** deletion.
- **Restriction (art. 18):** limitation of processing.
- **Data portability (art. 20):** structured format.
- **Objection (art. 21):** object to processing based on legitimate interest.
- **No automated decision-making (art. 22):** we do not perform automated decisions with legal effects.
- **Consent withdrawal (art. 7(3)):** withdraw consent at any time (Analytics, Personalized Ads) via app settings.
- **Lodge complaint (art. 77):** with the supervisory authority in your country - list at https://edpb.europa.eu/about-edpb/board/members_en

### 9.2 Data subjects in Brazil (LGPD art. 18)

Confirmation, access, correction, anonymization/blocking/deletion, portability, sharing information, consent withdrawal, opposition.

### 9.3 How to exercise

E-mail **suportccapps@gmail.com** with subject:
- EU: "GDPR Data Subject Request - [country]"
- Brazil: "Requisicao de Titular LGPD"

**Response time:** 30 days (GDPR, extendable by 60), 15 days (LGPD).

**Verification:** App Instance ID from the "About" screen.

## 10. Children

- **European Union (GDPR art. 8):** The Application is not directed to minors under 16. The age of consent for information society services varies by Member State (13-16). We do not knowingly collect data from minors under the applicable age.
- **Brazil (LGPD art. 14):** we do not collect data from children (<12) or adolescents (<18) without verifiable parental consent.

Parents/guardians may request deletion at suportccapps@gmail.com; we will delete within 30 days.

## 11. Security

- App sandbox + OS disk encryption for local data.
- HTTPS/TLS for communication with Firebase, AdMob, RevenueCat.
- Sub-processors with SOC 2 / ISO 27001 certifications.

In case of a data breach involving material risk, we will notify authorities and data subjects within **72 hours** (GDPR arts. 33-34) or applicable LGPD art. 48 deadlines.

## 12. Cookies and Identifiers (ePrivacy)

The Application does not use web cookies. It uses mobile identifiers (App Instance ID, AAID, IDFA, RevenueCat App User ID). For EU/UK users, these identifiers **are accessed only after consent** per ePrivacy Directive art. 5(3).

## 13. Changes to This Policy

Material changes will be announced via in-app banner on next launch. For EU data subjects, material changes require **explicit re-acceptance**. History at [URL].

## 14. Contact and Supervisory Authorities

- **Contact:** suportccapps@gmail.com
- **EU Representative:** [FILL IN AFTER APPOINTMENT]
- **Brazil:** ANPD - https://www.gov.br/anpd
- **EU:** your national authority - https://edpb.europa.eu/about-edpb/board/members_en
- **UK:** ICO - https://ico.org.uk

## 15. Governing Law

Governed by the laws of Brazil, without prejudice to non-waivable rights of EU/UK data subjects under GDPR and applicable national laws.

**Forum:** Fortaleza/CE. For EU consumers, Brussels I bis Regulation applies - EU consumers retain the right to the courts of their domicile (art. 18).

---

*Disclaimer: template only, does not substitute legal advice. Recommend review by EU counsel or a specialized service before EU launch, particularly for ePrivacy compliance and UMP implementation.*
