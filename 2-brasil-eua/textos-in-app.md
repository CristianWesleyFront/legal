# TEXTOS IN-APP - VERSAO BRASIL + EUA

Textos prontos para telas do app. Precisa detectar residencia do usuario para exibir avisos regionais corretos.

---

## 1. Detectar regiao para exibir avisos corretos

Estrategia recomendada:
- Detectar pais aproximado via IP (nao GPS) ou pelo locale/regiao do dispositivo (`Locale.getDefault().getCountry()`).
- Se `US` -> mostrar avisos CCPA + arbitragem.
- Se `US` e regiao `CA` -> mostrar toggle "Do Not Sell or Share".
- Se `BR` -> textos LGPD.

Nao bloqueie o app se detectar regiao errada - use como default (residencia declarada pelo usuario pode ser diferente da IP).

---

## 2. Banner de primeira abertura

### Se detectado US:

**Titulo:** Before you start

**Corpo:**
> By using this app, you agree to our [Privacy Policy](URL) and [Terms of Use](URL). The Terms include a mandatory arbitration clause and class action waiver, with a 30-day opt-out option. Read carefully.
>
> We collect minimal usage data and show ads to keep the app free. Subscribe to remove ads.

**Botoes:** "Accept and continue" | "Details"

### Se detectado BR:

**Titulo:** Antes de comecar

**Corpo:**
> Ao usar este aplicativo, voce concorda com nossa [Politica de Privacidade](URL) e [Termos de Uso](URL). Coletamos dados minimos e exibimos anuncios para manter o app gratuito. Voce pode remover anuncios com qualquer plano pago.

**Botoes:** "Aceitar e continuar" | "Ver detalhes"

---

## 3. Tela "Sobre" - dados para requisicao

Conteudo minimo (multi-idioma):

```
NOME DO APP
Versao: X.Y.Z

Desenvolvedor: Cristian Wesley Correia de Oliveira
Contato: suportccapps@gmail.com

[ Politica de Privacidade / Privacy Policy ]
[ Termos de Uso / Terms of Use ]

--- Suas informacoes de privacidade ---

App Instance ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
[Copiar]  [Solicitar meus dados por e-mail]

[ Desativar anuncios personalizados / Turn off personalized ads ]
[ Do Not Sell or Share My Personal Information (California) ]   <-- so exibir se detectar CA
[ Excluir meus dados de Analytics / Delete my Analytics data ]
```

O toggle "Do Not Sell or Share" e obrigatorio para residentes da California. Ao ativar, envie flag ao AdMob para servir apenas anuncios contextuais e desabilite Firebase Analytics para o dispositivo.

---

## 4. Tela de compra

### Para Android/BR:

```
[NOME DO PLANO] - [PRECO] / [PERIODO]

Voce recebe:
- Remocao de todos os anuncios
- Acesso a funcionalidades premium

Renovacao automatica ao fim de cada [periodo] pelo mesmo valor,
salvo cancelamento pela Play Store.

Cancelamento:
Play Store -> Perfil -> Pagamentos e assinaturas -> Assinaturas

Direito de arrependimento: 7 dias (CDC art. 49).

Ao assinar, voce concorda com Termos de Uso e Politica de Privacidade.
```

### Para iOS/US:

```
[PLAN NAME] - [PRICE] / [PERIOD]

You get:
- Ad removal
- Access to premium features

Auto-renews at the end of each [period] at the same price,
unless cancelled via App Store.

Cancellation:
Settings -> Your Name -> Subscriptions

Refund policy: as provided by Apple App Store.

By subscribing, you agree to the Terms of Use and Privacy Policy.
Terms include mandatory arbitration for US residents.
```

### Para vitalicio (dual):

```
LIFETIME PREMIUM / PREMIUM VITALICIO
[PRICE] - one-time / pagamento unico

Permanent ad removal + premium features access.
Valid while the app remains available in the store where purchased.
If the app is discontinued within 2 years, pro-rata refund available upon request.
7-day right of withdrawal (Brazil, CDC art. 49) applies.
```

---

## 5. Prompt de App Tracking Transparency (iOS)

Exigido pela Apple para acessar IDFA. Texto pre-prompt sugerido:

**Titulo (padrao Apple):** "Allow [App Name] to track your activity across other companies' apps and websites?"

**Explicacao (pre-prompt) - antes de mostrar o dialog nativo:**

```
Para manter o app gratuito, exibimos anuncios.
Se voce autorizar, os anuncios sao personalizados para
seus interesses (mais relevantes) e ganhamos mais por
impressao. Se recusar, voce ve anuncios genericos - o
app continua funcionando normalmente.

[Explicar o rastreio]  [OK, entendi - mostrar dialog Apple]
```

Ao aceitar, `AppTrackingTransparency` retorna `.authorized` e voce le IDFA.
Ao recusar, retorna `.denied` e voce serve apenas anuncios contextuais via AdMob.

---

## 6. Toggle "Do Not Sell or Share" (California)

Deve ser acessivel em no maximo 2 cliques da tela principal. Sugestao: Configuracoes -> Privacidade -> Do Not Sell or Share.

**Texto:**

```
Do Not Sell or Share My Personal Information

Under the California Consumer Privacy Act (CCPA) and CPRA,
you have the right to opt out of the sale or sharing of your
personal information for cross-context behavioral advertising.

[ TOGGLE OFF/ON ]

When enabled:
- AdMob will only serve non-personalized (contextual) ads to you.
- Firebase Analytics data collection is disabled for this device.
- You may see ads that are less relevant.

Note: this does not stop all data collection. See our
Privacy Policy for full details.
```

Implementacao tecnica:
- AdMob: `RequestConfiguration.Builder().setTagForUnderAgeOfConsent()` nao; para RDP use `MobileAds.getRequestConfiguration()` e as flags de `PublisherPrivacyPersonalizationState.DISABLED`.
- Ou use IAB Global Privacy Control signal se disponivel.
- Firebase: `FirebaseAnalytics.setAnalyticsCollectionEnabled(false)`.

---

## 7. E-mail pre-preenchido para CCPA request

**Para:** suportccapps@gmail.com
**Assunto:** CCPA / CPRA Consumer Request - [App Name]

**Corpo:**
```
Hello,

I, [YOUR NAME], a California resident, would like to
exercise the following rights under CCPA/CPRA:

[ ] Right to Know - categories and specific items
[ ] Right to Delete
[ ] Right to Correct
[ ] Right to Opt-Out of Sale/Sharing
[ ] Right to Limit Use of Sensitive Personal Information

To identify my data:
- App: [APP NAME]
- App version: [X.Y.Z]
- App Instance ID: [XXXXXXXX-XXXX-...]
- Approximate installation date: [DATE]

Thank you.
```

---

## 8. Aviso obrigatorio sobre arbitragem (US only)

Na primeira instalacao (US), deve aparecer destaque visivel:

```
ARBITRATION AND CLASS ACTION WAIVER

Our Terms of Use include a binding individual arbitration
clause and a class action waiver for US residents.

If you do not agree, you may opt out of the arbitration
provision by emailing suportccapps@gmail.com within 30 days
of first installation with the subject "Arbitration Opt-Out".

Full details in Section 13.3 of the Terms of Use.
```

Este aviso pode ser combinado com o banner da Secao 2 desta lista, mas deve ser destacado (bold, tamanho maior).

---

## 9. Play Store / App Store metadata

**Play Store:**
- Privacy Policy URL: URL do politica-privacidade-pt.md ou versao multi-lang hospedada
- Data Safety: coleta identificadores (App Instance ID, AAID), atividade no app, purchase history, marcar compartilhamento com Google para publicidade
- Politica de anuncios: marcar "Contem anuncios" = SIM

**App Store (quando publicar):**
- Privacy Policy URL: mesma URL
- License Agreement URL: URL dos termos-de-uso
- App Privacy Nutrition Label - marcar:
  - Identifiers: Device ID (used for Third-Party Advertising, Analytics)
  - Purchases: Purchase History (used for App Functionality)
  - Usage Data: Product Interaction (used for Analytics)
  - Diagnostics: Crash Data, Performance Data
- Marcar "Data Used to Track You" = Yes se usa AAID/IDFA para AdMob personalizado
