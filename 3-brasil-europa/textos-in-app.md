# TEXTOS IN-APP - VERSAO BRASIL + EUROPA

Adicione ao stack anterior um Consent Management Platform (CMP) obrigatorio para servir anuncios/analytics na UE.

---

## 1. IMPLEMENTACAO CRITICA - Google UMP (User Messaging Platform)

**Sem isso, voce nao pode servir anuncios personalizados nem coletar Analytics de usuarios UE/UK.** A partir de 2024, o Google exige IAB TCF 2.2 para trafego UE em AdMob.

### 1.1 Passos de implementacao

**Android (Kotlin):**
```
implementation("com.google.android.ump:user-messaging-platform:2.2.0")

// No onCreate da MainActivity:
val params = ConsentRequestParameters.Builder()
    .setTagForUnderAgeOfConsent(false)
    .build()

val consentInformation = UserMessagingPlatform.getConsentInformation(this)
consentInformation.requestConsentInfoUpdate(
    this,
    params,
    {
        UserMessagingPlatform.loadAndShowConsentFormIfRequired(this) { formError ->
            if (consentInformation.canRequestAds()) {
                initializeMobileAdsSdk()
                initializeFirebaseAnalytics()  // Somente apos consentimento
            }
        }
    },
    { requestError -> /* handle error */ }
)
```

**iOS (Swift):**
```
import UserMessagingPlatform

let parameters = UMPRequestParameters()
parameters.tagForUnderAgeOfConsent = false

UMPConsentInformation.sharedInstance.requestConsentInfoUpdate(with: parameters) { error in
    UMPConsentForm.loadAndPresentIfRequired(from: viewController) { error in
        if UMPConsentInformation.sharedInstance.canRequestAds {
            self.initializeMobileAdsSdk()
            self.initializeFirebaseAnalytics()
        }
    }
}
```

### 1.2 Configurar no AdMob Console

- AdMob Console -> Privacy & messaging -> **GDPR message** -> criar
- Selecionar publisher: seu ID de publisher
- Escolher configuracoes: "Consent, manage options, do not consent"
- Vincular URL da Politica de Privacidade (versao inglesa e portuguesa)
- Publicar

### 1.3 Botao para revisar/retirar consentimento

Adicione em Configuracoes -> Preferencias de privacidade:

```
[Ver e alterar preferencias de consentimento]

Ao clicar, chamar:
UserMessagingPlatform.showPrivacyOptionsForm(this) { formError -> ... }

Isso mostra o CMP novamente e permite alterar consentimento.
```

---

## 2. Banner inicial (Brasil e UE)

### Se detectado UE/UK:
- Primeiro, mostrar CMP do Google UMP (ver Secao 1)
- Apos consentimento, mostrar banner de aceite dos Termos:

```
Antes de comecar

Ao usar este aplicativo, voce concorda com nossa
Politica de Privacidade e Termos de Uso.

- Seus dados ficam no seu dispositivo.
- Coletamos telemetria de uso e servimos anuncios apenas
  com seu consentimento (voce escolhe nas configuracoes).
- Voce pode retirar consentimento a qualquer momento.

[Aceitar termos]  [Ver detalhes]
```

### Se detectado BR:
- Nao precisa de CMP obrigatorio, mas e boa pratica ter opt-in ativo para analytics.
- Mostrar banner de aceite dos Termos (mesmo texto acima adaptado ao PT).

---

## 3. Tela "Sobre" com controle de consentimento

```
NOME DO APP
Versao: X.Y.Z

Desenvolvedor: Cristian Wesley Correia de Oliveira
Contato: suportccapps@gmail.com

[Politica de Privacidade]  [Termos de Uso]

--- Suas preferencias de privacidade ---

Analytics (Firebase):       [ ATIVO / DESATIVADO ]
Anuncios personalizados:    [ ATIVO / DESATIVADO ]

[Alterar preferencias de consentimento]  (abre UMP)

--- Suas informacoes ---

App Instance ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
[Copiar]  [Solicitar meus dados por e-mail]
[Excluir meus dados de Analytics]
```

---

## 4. Tela de compra (com renuncia UE ao cooling-off)

Para usuarios UE:

```
[NOME DO PLANO] - [PRECO] / [PERIODO]

Voce recebe:
- Remocao de anuncios
- Acesso a funcionalidades premium

Renovacao automatica ao fim de cada [periodo] pelo mesmo valor,
salvo cancelamento na loja.

--- Direito de retratacao ---

Pela Diretiva 2011/83/UE, voce tem 14 dias para retratar-se.
Para conteudo digital, se voce comecar a usar imediatamente,
renuncia ao direito de retratacao.

[ ] Concordo em iniciar imediatamente e renuncio ao direito
    de retratacao de 14 dias.

Sem marcar, o acesso comeca somente apos 14 dias.

[Confirmar compra]
```

Para usuarios BR, o texto e mais simples:

```
[NOME DO PLANO] - [PRECO] / [PERIODO]

Voce recebe:
- Remocao de anuncios
- Acesso a funcionalidades premium

Renovacao automatica ao fim de cada [periodo], salvo
cancelamento na Play Store.

Direito de arrependimento: 7 dias corridos (CDC art. 49).

[Confirmar compra]
```

Para Vitalicio (dual UE/BR):

```
PREMIUM VITALICIO
[PRECO] - pagamento unico

Beneficios permanentes:
- Sem anuncios
- Funcionalidades premium

Valido enquanto o app estiver disponivel na loja onde comprou.
Descontinuacao em ate 2 anos: reembolso proporcional mediante
solicitacao.

Direito de retratacao: 14 dias (UE) / 7 dias (BR).

[ ] (UE) Concordo em iniciar imediatamente e renuncio ao
    direito de retratacao.

[Confirmar compra]
```

---

## 5. Banner de mudanca material da politica (UE requer reaceitacao)

```
Atualizamos nossa Politica de Privacidade

Fizemos mudancas materiais em [DATA]:
- [Ponto 1]
- [Ponto 2]

Para continuar usando o aplicativo, precisamos que voce
reaceite os novos termos.

[Ler nova politica]  [Aceitar e continuar]
```

Sem aceite, apos X dias, bloqueie funcionalidades que dependem de consentimento (analytics, ads personalizados).

---

## 6. E-mail pre-preenchido para GDPR request

**Para:** suportccapps@gmail.com
**Assunto:** GDPR Data Subject Request - [pais]

**Corpo:**
```
Hello,

I, [YOUR NAME], residing in [COUNTRY], would like to exercise
the following rights under GDPR:

[ ] Article 15 - Right of access
[ ] Article 16 - Rectification
[ ] Article 17 - Erasure (right to be forgotten)
[ ] Article 18 - Restriction of processing
[ ] Article 20 - Data portability
[ ] Article 21 - Objection
[ ] Article 7(3) - Withdrawal of consent

To identify my data:
- App: [APP NAME]
- App version: [X.Y.Z]
- App Instance ID: [XXXXXXXX-XXXX-...]
- Approximate installation date: [DATE]

I understand you will respond within 30 days (or up to 90
days with justification).

Thank you.
```

---

## 7. Notificacao de violacao de dados (template para preparar)

Se ocorrer breach, prepare rapidamente (72h):

```
Data Breach Notification

To: [Supervisory Authority - Brazil ANPD or EU DPA]
From: Cristian Wesley Correia de Oliveira
Date of notification: [DATE]
Date of breach discovered: [DATE]
Date of breach occurred: [DATE OR RANGE]

1. Nature of the breach:
[Description]

2. Categories and approximate number of data subjects:
[Count and categories]

3. Categories and approximate number of records:
[Count and categories]

4. Likely consequences:
[Assessment]

5. Measures taken or proposed:
[Actions]

6. Contact point:
suportccapps@gmail.com
```

---

## 8. Metadata das lojas

**Play Console -> Data Safety (comparado com versao 1):**
- Marcar coleta condicional: "Only with user consent" (para Analytics e ads personalizados na UE)
- Especificar que dados sao criptografados em transito
- Especificar mecanismo de exclusao de dados

**App Store Privacy Label (quando iOS):**
- Ver textos-in-app.md da versao 2 mais adicoes:
  - Ativar "Data Used to Track You" apenas se usuario UE consentir via ATT + UMP
  - Marcar "Data Linked to You" apenas para itens onde ha vinculo (nao usa e-mail, entao a maioria e "Not Linked")
