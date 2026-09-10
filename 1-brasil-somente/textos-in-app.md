# TEXTOS IN-APP - VERSAO BRASIL SOMENTE

Textos prontos para colar nas telas do app. Adapte nomes e valores conforme cada aplicativo.

---

## 1. Banner de primeira abertura (aceite de politica)

**Titulo:** Antes de comecar

**Corpo:**
> Ao usar este aplicativo, voce concorda com nossa [Politica de Privacidade](URL) e [Termos de Uso](URL). Coletamos dados minimos de uso e exibimos anuncios para manter o app gratuito. Voce pode remover anuncios com qualquer plano pago.

**Botoes:**
- "Aceitar e continuar" (primario)
- "Ver detalhes" (secundario - abre a Politica in-app)

---

## 2. Tela "Sobre" (obrigatoria para requisicoes de titular)

**Titulo:** Sobre

Conteudo minimo:

```
NOME DO APP
Versao: X.Y.Z

Desenvolvedor: Cristian Wesley Correia de Oliveira
Contato: suportccapps@gmail.com

[Politica de Privacidade]  [Termos de Uso]

--- Informacoes para requisicao de dados ---

Se voce quer exercer seus direitos LGPD (acesso, correcao, exclusao),
envie e-mail para suportccapps@gmail.com informando o codigo abaixo:

App Instance ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX

[Copiar codigo]  [Enviar requisicao por e-mail]

--- Preferencias de privacidade ---

[ Desativar anuncios personalizados ]
[ Excluir meus dados de Analytics ]

Retencao de dados: 14 meses (padrao Firebase)
```

**Notas de implementacao:**
- App Instance ID: obter via `FirebaseAnalytics.getInstance(context).appInstanceId`
- Botao "Enviar requisicao por e-mail" abre intent com corpo pre-preenchido incluindo o App Instance ID
- "Excluir meus dados de Analytics" pode acionar `FirebaseAnalytics.resetAnalyticsData()` localmente e registrar solicitacao para deletion request no console Firebase

---

## 3. Tela de compra / assinatura

Exigencias das lojas + CDC art. 49. Coloque **acima** dos botoes de compra:

**Bloco padrao:**

```
[NOME DO PLANO]
[PRECO] / [PERIODO]

O que voce recebe:
- Remocao de todos os anuncios
- Acesso a funcionalidades premium

Renovacao: automatica ao fim de cada [periodo], no mesmo valor,
salvo cancelamento pela Play Store.

Cancele a qualquer momento:
Play Store -> Perfil -> Pagamentos e assinaturas -> Assinaturas

Direito de arrependimento: 7 dias corridos apos a compra
(CDC art. 49). Solicite reembolso na Google Play ou envie
e-mail para suportccapps@gmail.com.

Ao assinar, voce concorda com os Termos de Uso e a Politica
de Privacidade.
```

**Para o Vitalicio, texto especifico:**

```
PREMIUM VITALICIO
[PRECO] - pagamento unico

Voce recebe:
- Remocao permanente de anuncios
- Acesso a funcionalidades premium
- Sem renovacao automatica

Valido enquanto o aplicativo estiver disponivel na Google
Play. Se o app for descontinuado dentro de 2 anos da compra,
voce podera solicitar reembolso proporcional.

Direito de arrependimento: 7 dias corridos apos a compra
(CDC art. 49).
```

---

## 4. Banner de mudanca de politica

Ao detectar versao nova da politica:

**Titulo:** Atualizamos nossa Politica de Privacidade

**Corpo:**
> Revisamos nossa Politica de Privacidade e Termos de Uso em [DATA]. Principais mudancas: [LISTAR 2-3 PONTOS].

**Botoes:**
- "Ler agora" (abre in-app)
- "Continuar depois" (fecha, pergunta de novo na proxima abertura)

---

## 5. Botao "Restaurar compras"

Obrigatorio na tela de assinatura (exigencia Apple; boa pratica Android):

```
Ja comprou anteriormente com esta conta?
[Restaurar compras]
```

Ao acionar, chame `Purchases.shared.restorePurchases()` (RevenueCat) ou equivalente.

---

## 6. Modelo de e-mail pre-preenchido para requisicao de titular

Quando usuario clica em "Enviar requisicao por e-mail":

**Para:** suportccapps@gmail.com
**Assunto:** Requisicao de Titular LGPD - [NOME DO APP]

**Corpo (pre-preenchido):**
```
Ola,

Eu, [PREENCHER SEU NOME], gostaria de exercer os seguintes
direitos previstos no art. 18 da LGPD:

[ ] Confirmacao da existencia de tratamento
[ ] Acesso aos meus dados
[ ] Correcao
[ ] Anonimizacao / bloqueio / eliminacao
[ ] Portabilidade
[ ] Informacoes sobre compartilhamento
[ ] Revogacao de consentimento
[ ] Oposicao ao tratamento

Informacoes para identificacao dos meus dados:
- App: [NOME DO APP]
- Versao do app: [X.Y.Z]
- App Instance ID: [XXXXXXXX-XXXX-...]
- Data aproximada de instalacao: [DATA]

Obrigado(a).
```

---

## 7. Nota rodape das lojas (short description)

**Google Play - Descricao curta (80 caracteres):** manter livre para marketing.

**Google Play - Politica de Privacidade (campo obrigatorio):** apontar para URL publica hospedada em GitHub Pages ou dominio proprio. Nunca Google Docs.

**App Store - Privacy Policy URL:** mesma URL da Play.

**App Store - EULA:** apontar para URL dos Termos de Uso hospedados. Se nao apontar, Apple usa EULA padrao dela (menos protetivo para voce).

## 8. Tela de conexao Google Drive (apps que tiverem o recurso)

Mostrar **antes** do botao de conectar a conta Google:

```
Backup no Google Drive (opcional)

O backup envia uma copia dos seus dados do aplicativo para **a sua** conta Google Drive. O desenvolvedor nao recebe esses arquivos em servidor proprio.

Voce pode desconectar a qualquer momento. Arquivos ja enviados continuam no seu Drive ate voce apaga-los la.

Ao conectar, voce concorda com a Politica de Privacidade e os Termos de Uso.
[Conectar conta Google]
```
