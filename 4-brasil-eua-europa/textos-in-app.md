# TEXTOS IN-APP - VERSAO GLOBAL (BR + EUA + UE + UK)

Cobre todos os fluxos regionais. O app precisa detectar regiao para exibir prompts corretos.

---

## 1. Deteccao de regiao

Estrategia (na primeira abertura, apos aceite basico):

```
1. Detectar `Locale.getDefault().getCountry()` ou equivalente iOS
2. Consultar geo-IP (aproximado, nao GPS)
3. Definir fluxo:
   - Se EU/UK -> UMP obrigatorio antes de qualquer coleta
   - Se California -> CCPA toggle disponivel + ATT (iOS)
   - Se outro US -> ATT (iOS)
   - Se BR -> banner simples com opt-in ativo
   - Fallback default: UMP (mais restritivo)
```

Guarde a regiao detectada + regiao declarada pelo usuario (se pedir); em conflito, prevalece a mais restritiva.

---

## 2. UMP (usuarios UE/UK) - CRITICO

Ver `3-brasil-europa/textos-in-app.md`, Secao 1, para implementacao completa Android/iOS.

Diferenca chave nesta versao 4: quando detectar usuario nao-UE, **pular UMP** e usar consentimento in-app proprio (BR/US).

---

## 3. Banner inicial por regiao

### UE/UK (apos UMP):

**Titulo:** Antes de comecar / Before you start

```
Ao usar este aplicativo, voce concorda com nossos
Termos de Uso e Politica de Privacidade.

Seus dados ficam no seu dispositivo.
Voce ja configurou suas preferencias de consentimento;
altere a qualquer momento em Configuracoes -> Privacidade.

[Aceitar termos]  [Ler detalhes]
```

### California (US):

**Titulo:** Before you start

```
By using this app, you agree to our Terms of Use and Privacy Policy.

IMPORTANT: These Terms include a mandatory arbitration clause
and class action waiver for US residents, with a 30-day
opt-out option.

Under California CCPA/CPRA, you may opt out of sale/sharing
of your personal information at any time via Settings.

We show ads to keep the app free. Subscribe to remove ads.

[Accept and continue]  [Details]
```

### Outros EUA:

Mesmo texto que California mas sem menção à CCPA (não aplicável).

### BR:

Mesmo texto da versao 1-brasil-somente, Secao 2 (traduzido para PT).

---

## 4. Prompts ATT (iOS - US + qualquer regiao)

Ver `2-brasil-eua/textos-in-app.md`, Secao 5.

Pre-prompt em multi-idioma. Chame antes do dialog nativo Apple.

---

## 5. Tela "Sobre" - versao completa multi-jurisdicao

```
NOME DO APP
Versao: X.Y.Z

Desenvolvedor: Cristian Wesley Correia de Oliveira
Contato: suportccapps@gmail.com
Endereco: [ENDERECO POSTAL]
Representante UE: [DADOS APOS CONTRATAR]
Representante UK: [DADOS APOS CONTRATAR]

[Politica de Privacidade / Privacy Policy]
[Termos de Uso / Terms of Use]

--- Suas preferencias de privacidade ---

Analytics (Firebase):           [ ATIVO / DESATIVADO ]
Anuncios personalizados:        [ ATIVO / DESATIVADO ]

Se UE/UK detectado:
[Alterar preferencias de consentimento (UMP)]

Se California detectado:
[Do Not Sell or Share My Personal Information]

Se iOS:
[Configuracoes de rastreio (App Tracking Transparency)]

--- Suas informacoes ---

App Instance ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
[Copiar]
[Solicitar meus dados por e-mail] (roteia para GDPR / CCPA / LGPD)
[Excluir meus dados de Analytics]

--- Sobre este app ---

Este aplicativo coleta apenas dados minimos.
Todos os seus conteudos permanecem no seu dispositivo.
Detalhes completos na Politica de Privacidade.
```

---

## 6. Tela de compra - versao multi-regiao

Detectar regiao do usuario e exibir bloco especifico.

### UE:

```
[NOME DO PLANO] - [PRECO] / [PERIODO]

Voce recebe:
- Remocao de anuncios
- Acesso a funcionalidades premium

Renovacao automatica ao fim de cada [periodo].
Cancele a qualquer momento na App Store / Play Store.

--- Direito de retratacao ---

Pela Diretiva 2011/83/UE, voce tem 14 dias para retratar.
Para conteudo digital, se comecar a usar imediatamente,
renuncia ao direito de retratacao.

[ ] Concordo em iniciar imediatamente e renuncio ao direito
    de retratacao de 14 dias. (Sem marcar, acesso comeca
    somente apos 14 dias.)

[Confirmar compra]
```

### BR:

```
[NOME DO PLANO] - [PRECO] / [PERIODO]

Voce recebe:
- Remocao de anuncios
- Acesso a funcionalidades premium

Renovacao automatica salvo cancelamento na loja.

Direito de arrependimento: 7 dias corridos (CDC art. 49).

[Confirmar compra]
```

### EUA:

```
[PLAN NAME] - [PRICE] / [PERIOD]

You get:
- Ad removal
- Premium features access

Auto-renews at the end of each [period].
Cancel anytime via App Store / Play Store.

Refund policy: as provided by the store. Terms include
mandatory arbitration for US residents; see Terms of Use
for opt-out.

[Confirm purchase]
```

### Vitalicio (dual/multi):

```
LIFETIME PREMIUM / PREMIUM VITALICIO
[PRECO] - one-time / pagamento unico

Beneficios permanentes:
- Sem anuncios
- Funcionalidades premium

Valido enquanto o app estiver disponivel na loja onde
comprou. Descontinuacao em ate 2 anos: reembolso proporcional
mediante solicitacao.

Direitos de retratacao/arrependimento aplicaveis conforme
sua jurisdicao:
- Brasil: 7 dias (CDC art. 49)
- UE: 14 dias (Diretiva 2011/83), com opcao de renuncia
- EUA: politica da loja

[ ] (UE) Renuncio ao direito de retratacao de 14 dias
    para iniciar imediatamente.

[Confirmar / Confirm]
```

---

## 7. Toggle "Do Not Sell or Share" (California - obrigatorio)

Ver `2-brasil-eua/textos-in-app.md`, Secao 6.

Deve ser acessivel em <=2 cliques da tela principal.

---

## 8. Banner de mudanca material da politica

### UE/UK - reaceitacao explicita obrigatoria:

```
Atualizamos nossa Politica de Privacidade

Mudancas materiais em [DATA]:
- [Ponto 1]
- [Ponto 2]

Para continuar usando o aplicativo com todas as
funcionalidades que envolvem seus dados, precisamos que
voce reaceite os novos termos.

[Ler nova politica]  [Aceitar e continuar]
```

Sem reaceitacao, apos X dias (sugestao: 30), bloqueie coleta de Analytics e ads personalizados.

### BR/US - notificacao simples:

```
We updated our Privacy Policy

Effective [DATE]. Key changes:
- [Point 1]
- [Point 2]

Continued use of the app implies acceptance.

[Read]  [Continue]
```

---

## 9. Templates de e-mail pre-preenchido

Combinados de v2 (CCPA) + v3 (GDPR) + v1 (LGPD). O botao "Solicitar meus dados" na tela Sobre deve rotear conforme regiao detectada:

- Se UE/UK -> template GDPR (ingles)
- Se California -> template CCPA
- Se BR -> template LGPD (portugues)
- Se outro US -> template CCPA generico com nome do estado

Ver v2 Secao 7 e v3 Secao 6 para modelos.

---

## 10. Aviso de arbitragem (US)

Ver `2-brasil-eua/textos-in-app.md`, Secao 8. Exibir no banner inicial US com destaque.

---

## 11. Notificacao de violacao de dados (template global)

Ver `3-brasil-europa/textos-in-app.md`, Secao 7. Prazos:
- GDPR/UK GDPR: 72 horas para autoridade + comunicacao a titulares se alto risco
- LGPD: prazo razoavel definido pela ANPD (geralmente 2 dias uteis)
- California: sem prazo fixo mas notificacao "em maior brevidade razoavel possivel"

Tenha o template pronto.

---

## 12. Metadata das lojas

**Play Console -> Data Safety:**
- Marcar coleta condicional para Analytics e Ads (com consentimento na UE)
- Descrever mecanismo de exclusao (e-mail para requisicao formal)
- Coerencia com politica publicada
- Marcar "Data is encrypted in transit"

**App Store Privacy Label (iOS):**
- Identifiers: Device ID -> Third-Party Advertising, Analytics
- Purchases: Purchase History -> App Functionality
- Usage Data: Product Interaction -> Analytics
- Diagnostics: Crash Data, Performance -> App Functionality
- "Data Used to Track You" = Yes (por causa do IDFA para AdMob)
- Preencher separadamente para "Data Linked to You" (identificadores) e "Data Not Linked to You" (conteudo do usuario, que nunca sai do device)

**AdMob Console:**
- GDPR message via UMP configurada
- CCPA compliance ativa
- URL da politica atualizada
- Ad tech providers configurados conforme lista dinamica

---

## 13. Checklist visual antes de publicar

- [ ] Banner inicial correto por regiao
- [ ] UMP integrado (Android + iOS)
- [ ] ATT prompt (iOS)
- [ ] Toggle Do Not Sell or Share (California)
- [ ] Tela Sobre com App Instance ID
- [ ] Botao Restaurar compras
- [ ] Tela de compra com disclaimer regional correto
- [ ] Banner de mudanca de politica (com reaceitacao UE)
- [ ] E-mail pre-preenchido rotado por regiao
- [ ] Aviso de arbitragem para US
