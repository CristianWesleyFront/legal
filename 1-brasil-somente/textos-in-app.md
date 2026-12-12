# TEXTOS IN-APP - VERSÃO BRASIL SOMENTE

Textos prontos para colar nas telas do app. Adapte nomes e valores conforme cada aplicativo.

**Versão dos documentos legais de referência:** Política 3.0 / Termos 3.0 (11 de dezembro de 2026) — inclui conta em nuvem, sync e compartilhamento (EstoqueFácil).

---

## 1. Banner de primeira abertura (aceite de política)

**Título:** Antes de começar

**Corpo:**
> Ao usar este aplicativo, você concorda com nossa [Política de Privacidade](URL) e [Termos de Uso](URL). Coletamos dados mínimos de uso e exibimos anúncios para manter o app gratuito. Você pode remover anúncios com qualquer plano pago. Funcionalidades de conta em nuvem, se usadas, tratam dados conforme a Política.

**Botões:**
- "Aceitar e continuar" (primário)
- "Ver detalhes" (secundário - abre a Política in-app)

---

## 2. Tela "Sobre" (obrigatória para requisições de titular)

**Título:** Sobre

Conteúdo mínimo:

```
NOME DO APP
Versão: X.Y.Z

Desenvolvedor: Cristian Wesley Correia de Oliveira
Contato: suportccapps@gmail.com

[Política de Privacidade]  [Termos de Uso]

--- Informações para requisição de dados ---

Se você quer exercer seus direitos LGPD (acesso, correção, exclusão),
envie e-mail para suportccapps@gmail.com informando o código abaixo
(e o e-mail da conta em nuvem, se tiver):

App Instance ID: XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX

[Copiar código]  [Enviar requisição por e-mail]

--- Preferências de privacidade ---

[ Desativar anúncios personalizados ]
[ Excluir meus dados de Analytics ]

Retenção de dados Analytics: 14 meses (padrão Firebase)
```

**Notas de implementação:**
- App Instance ID: obter via `FirebaseAnalytics.getInstance(context).appInstanceId`
- Botão "Enviar requisição por e-mail" abre intent com corpo pré-preenchido incluindo o App Instance ID
- "Excluir meus dados de Analytics" pode acionar `FirebaseAnalytics.resetAnalyticsData()` localmente e registrar solicitação para deletion request no console Firebase

---

## 3. Tela de compra / assinatura

Exigências das lojas + CDC art. 49. Coloque **acima** dos botões de compra:

**Bloco padrão:**

```
[NOME DO PLANO]
[PREÇO] / [PERÍODO]

O que você recebe:
- Remoção de todos os anúncios
- Acesso a funcionalidades premium

Renovação: automática ao fim de cada [período], no mesmo valor,
salvo cancelamento pela Play Store.

Cancele a qualquer momento:
Play Store -> Perfil -> Pagamentos e assinaturas -> Assinaturas

Direito de arrependimento: 7 dias corridos após a compra
(CDC art. 49). Solicite reembolso na Google Play ou envie
e-mail para suportccapps@gmail.com.

Ao assinar, você concorda com os Termos de Uso e a Política
de Privacidade.
```

**Para o Vitalício, texto específico:**

```
PREMIUM VITALÍCIO
[PREÇO] - pagamento único

Você recebe:
- Remoção permanente de anúncios
- Acesso a funcionalidades premium
- Sem renovação automática

Válido enquanto o aplicativo estiver disponível na Google
Play. Se o app for descontinuado dentro de 2 anos da compra,
você poderá solicitar reembolso proporcional.

Direito de arrependimento: 7 dias corridos após a compra
(CDC art. 49).
```

---

## 4. Banner de mudança de política

Ao detectar versão nova da política:

**Título:** Atualizamos nossa Política de Privacidade

**Corpo:**
> Revisamos nossa Política de Privacidade e Termos de Uso em [DATA]. Principais mudanças: [LISTAR 2-3 PONTOS].

**Sugestão de pontos para a v3.0 (EstoqueFácil / nuvem):**
> Principais mudanças: conta em nuvem opcional; sincronização e compartilhamento de lojas; exclusão de conta imediata e irreversível para dados de sua titularidade; dados offline no aparelho não são apagados pela exclusão da conta.

**Botões:**
- "Ler agora" (abre in-app)
- "Continuar depois" (fecha, pergunta de novo na próxima abertura)

---

## 5. Botão "Restaurar compras"

Obrigatório na tela de assinatura (exigência Apple; boa prática Android):

```
Já comprou anteriormente com esta conta?
[Restaurar compras]
```

Ao acionar, chame `Purchases.shared.restorePurchases()` (RevenueCat) ou equivalente.

---

## 6. Modelo de e-mail pré-preenchido para requisição de titular

Quando usuário clica em "Enviar requisição por e-mail":

**Para:** suportccapps@gmail.com
**Assunto:** Requisição de Titular LGPD - [NOME DO APP]

**Corpo (pré-preenchido):**
```
Olá,

Eu, [PREENCHER SEU NOME], gostaria de exercer os seguintes
direitos previstos no art. 18 da LGPD:

[ ] Confirmação da existência de tratamento
[ ] Acesso aos meus dados
[ ] Correção
[ ] Anonimização / bloqueio / eliminação
[ ] Portabilidade
[ ] Informações sobre compartilhamento
[ ] Revogação de consentimento
[ ] Oposição ao tratamento

Informações para identificação dos meus dados:
- App: [NOME DO APP]
- Versão do app: [X.Y.Z]
- App Instance ID: [XXXXXXXX-XXXX-...]
- E-mail da conta em nuvem (se houver): [E-MAIL]
- Data aproximada de instalação: [DATA]

Obrigado(a).
```

---

## 7. Nota rodapé das lojas (short description)

**Google Play - Descrição curta (80 caracteres):** manter livre para marketing.

**Google Play - Política de Privacidade (campo obrigatório):** apontar para URL pública hospedada em GitHub Pages ou domínio próprio. Nunca Google Docs.

**App Store - Privacy Policy URL:** mesma URL da Play.

**App Store - EULA:** apontar para URL dos Termos de Uso hospedados. Se não apontar, Apple usa EULA padrão dela (menos protetivo para você).

## 8. Tela de conexão Google Drive (apps que tiverem o recurso)

Mostrar **antes** do botão de conectar a conta Google:

```
Backup no Google Drive (opcional)

O backup envia uma cópia dos seus dados do aplicativo para **a sua** conta Google Drive. O desenvolvedor não recebe esses arquivos em servidor próprio.

Você pode desconectar a qualquer momento. Arquivos já enviados continuam no seu Drive até você apagá-los lá.

Ao conectar, você concorda com a Política de Privacidade e os Termos de Uso.
[Conectar conta Google]
```

---

## 9. Tela de criação de conta (C.1 — nuvem / EstoqueFácil)

```
Criar conta

Você pode continuar usando o aplicativo offline sem conta, mas
para sincronizar entre dispositivos, guardar catálogo na nuvem
e compartilhar lojas com outros usuários, precisará de uma conta.

Escolha como criar sua conta:

[  ] Continuar com Google
[  ] Continuar com Apple (iOS, quando disponível)
[  ] Continuar com e-mail e senha (quando disponível)

Coletaremos:
- E-mail (para recuperação e comunicações essenciais)
- Identificador estável da sua conta Google/Apple (se usar
  login federado)

Não usaremos seu e-mail para marketing sem consentimento.

Ao criar conta, você concorda com nossos Termos de Uso e
Política de Privacidade.

[Criar conta]  [Voltar]
```

---

## 10. Tela de exportar dados / portabilidade (C.2)

```
Exportar meus dados

Você pode baixar uma cópia dos seus dados de nuvem a qualquer
momento (quando o recurso estiver disponível).

[Baixar dados agora]

Preparamos um arquivo (ex.: ZIP) contendo, conforme aplicável:
- backup.json / CSV - registros do catálogo e da conta
- images/ - imagens enviadas ao armazenamento do Desenvolvedor
- shares.json - histórico de compartilhamentos / membros
- README.txt - instruções

Link para download por tempo limitado após gerado. Cópia pode
ser mantida em nossos registros por até 5 anos para comprovação
de atendimento à requisição de portabilidade (LGPD).

Última exportação: [DATA]
```

**Nota:** a exportação da nuvem **não** substitui cópia do SQLite local; ofereça também exportação offline quando existir.

---

## 11. Tela de excluir conta (C.3 — exclusão imediata)

```
Excluir minha conta

ATENÇÃO: Esta ação é IMEDIATA e IRREVERSÍVEL para os dados
de nuvem de sua titularidade.

O que será excluído na nuvem:
- Sua conta e credenciais
- Organizações, lojas e catálogo de que você seja proprietário
- Imagens associadas no armazenamento do Desenvolvedor
  (ex.: Cloudflare R2)
- Histórico de compartilhamentos sob sua titularidade
- Preferências de conta em nuvem

O que NÃO é apagado automaticamente:
- Banco SQLite e dados offline neste aparelho (desinstalle o
  app ou limpe os dados do aplicativo para removê-los)
- Estoque/catálogo de lojas em que você é apenas membro —
  remove-se só o seu acesso; os dados dos proprietários ficam

O que pode ser mantido (retenção legal / segurança):
- Logs de segurança mínimos por até 12 meses (anonimizados
  quando possível)
- Comprovantes de compra (obrigação fiscal - até 5 anos)
- Cópia da requisição de exclusão (comprovação LGPD)

Já exportou seus dados? [Exportar antes]

[Digite EXCLUIR para confirmar]:  __________

[Confirmar exclusão]  [Cancelar]
```

---

## 12. Aviso para compartilhamento de loja / catálogo (C.4)

Ao iniciar compartilhamento / convite:

```
Compartilhar [nome da loja / item]

Você vai compartilhar este conteúdo com outros usuários.

Ao compartilhar:
- Sua identidade será visível aos usuários com quem você
  compartilha
- Eles poderão [ler / editar / gerenciar] conforme a permissão
- Você pode revogar acesso a qualquer momento
- Não compartilhe dados pessoais de terceiros sem autorização

Compartilhar com:
[e-mail ou convite]

Permissão:  [Leitura]  [Edição]  [Outra]

[Compartilhar]  [Cancelar]
```
