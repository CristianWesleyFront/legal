# ANEXO MASTER - BACKEND FUTURO (Cloudflare R2 + contas de usuario + compartilhamento)

**Aplicavel a todas as 4 versoes** (1-brasil-somente, 2-brasil-eua, 3-brasil-europa, 4-brasil-eua-europa). Ative este anexo quando efetivamente lancar backend.

**Cenario coberto:**
- Cloud sync/backup de dados do usuario
- Compartilhamento entre usuarios (ex.: catalogo de estoque compartilhado)
- Contas de usuario com autenticacao
- Cloudflare R2 para armazenamento de imagens/arquivos
- Banco de dados no servidor (opcao a definir - Cloudflare D1, Supabase, Turso, PostgreSQL managed, etc.)

---

## COMO USAR ESTE ANEXO

1. Quando decidir lancar backend, crie novo release da Politica (versao 3.0).
2. **Substitua** as secoes marcadas nos documentos originais pelas versoes deste anexo.
3. **Adicione** as secoes novas onde indicado.
4. **Atualize** o Data Safety form da Play e o Privacy Nutrition Label da Apple.
5. Para usuarios UE/UK, **exija reaceitacao explicita** da nova politica (banner in-app bloqueante).

---

## PARTE A - SUBSTITUICOES E ADICOES NA POLITICA DE PRIVACIDADE

### A.1 Substituir Secao 4.1 (dados no dispositivo)

**Texto atual:**
> "Todo conteudo que voce cria [...] fica em SQLite [...] O Desenvolvedor nao possui acesso, nao transmite para servidores proprios (nao ha backend)"

**Substituir por:**

```
### 4.1 Dados armazenados no seu dispositivo

Todo conteudo criado localmente no Aplicativo (textos, notas,
imagens, arquivos, configuracoes) e gravado em banco SQLite
e no sistema de arquivos do dispositivo.

Se voce **nao ativar** as funcionalidades de sincronizacao em
nuvem ou compartilhamento, esses dados permanecem exclusivamente
no seu dispositivo, sem transmissao para servidores.
```

### A.2 Substituir Secao 4.6 (dados nao coletados)

**Remover** a linha "Sincronizacao em nuvem dos seus dados pessoais" - agora coletamos, condicionalmente.

**Substituir por:**

```
### 4.6 Dados que NAO coletamos

- Coordenadas GPS precisas
- Dados de saude ou biometria
- Contatos, ligacoes ou mensagens
- Historico de navegacao fora do Aplicativo
- Dados financeiros (numero de cartao) - ficam com Google/Apple
```

### A.3 Adicionar nova Secao 4.7 (dados no servidor)

Inserir logo apos 4.6:

```
### 4.7 Dados armazenados nos nossos servidores (funcionalidades opcionais)

Ao ativar cloud sync, backup em nuvem ou compartilhamento
entre usuarios, os seguintes dados sao transmitidos aos
nossos servidores:

**Conta de usuario (obrigatoria para backend):**
- Identificador da conta (email ou identificador anonimo se
  optar por conta anonima)
- Data de criacao da conta
- Ultimo acesso
- Preferencias de sincronizacao

**Dados sincronizados:**
- Registros do banco SQLite local (transformados em
  representacao de servidor)
- Metadados dos itens (data de criacao, autor, versao)
- Referencias a arquivos armazenados no Cloudflare R2

**Imagens e arquivos:**
- Armazenados no **Cloudflare R2**
- Cada arquivo recebe identificador aleatorio; nao usa nome
  original do arquivo como URL publica
- Acesso restrito por autenticacao (URLs assinadas com
  expiracao)

**Compartilhamento entre usuarios:**
- Lista de itens compartilhados por voce
- Identificadores de contas com quem voce compartilha
- Permissoes de acesso (leitura, edicao)
- Log de acessos e modificacoes (para auditoria e
  resolucao de conflitos)

Retencao no servidor:
- Enquanto a conta estiver ativa
- Apos exclusao da conta: 30 dias de janela de recuperacao,
  depois exclusao completa e irreversivel
- Copias em backup: ate 90 dias
- Logs operacionais: 12 meses
```

### A.4 Substituir Secao "Sub-processadores"

Adicionar as linhas novas a tabela existente:

```
| Cloudflare, Inc. (R2 storage) | Armazenamento de imagens/arquivos | EUA + rede edge global | Cloudflare DPA + SCCs |
| Cloudflare, Inc. (Workers/D1/KV se aplicavel) | Compute e banco | EUA + rede edge global | Cloudflare DPA + SCCs |
| [SERVICO DE AUTENTICACAO] | Autenticacao de contas | [LOCALIZACAO] | DPA + SCCs |
```

Servico de autenticacao - opcoes a considerar (escolher UM):

| Opcao | Prós | Contras |
|---|---|---|
| **Firebase Authentication** | Ja usa Firebase, integracao facil, gratis ate 10k MAU | Adiciona mais dados no Google |
| **Cloudflare Access / Workers Auth** | Mantem tudo Cloudflare, sem novo vendor | Requer implementacao custom |
| **Supabase Auth** | Includes DB tambem, PostgreSQL gerenciado | Adiciona Supabase como novo sub-processador |
| **Auth0** | Muito robusto | Caro apos plano free (7k MAU) |
| **Clerk** | Excelente DX, UX pronta | Custa $25+/mes cedo |

**Recomendado para seu perfil**: Firebase Authentication (voce ja usa Firebase para Analytics, e o vinculo com Google esta declarado). Substituir `[SERVICO DE AUTENTICACAO]` por `Google LLC (Firebase Authentication)` e mesclar a linha existente do Firebase.

### A.5 Adicionar nova Secao (5.5) "Bases legais para backend"

Inserir na tabela de bases legais:

```
| Sincronizacao em nuvem (opcional) | Contract (b) | Consentimento (I) - opt-in explicito |
| Compartilhamento entre usuarios | Contract (b) | Contrato (VI) |
| Autenticacao / gerenciamento de conta | Contract (b) | Contrato (VI) |
| Prevencao de fraude / seguranca do servidor | Legitimate interest (f) | Legitimo interesse (IX) |
```

### A.6 Atualizar Secao "Transferencia internacional"

Adicionar paragrafo:

```
**Cloudflare** processa dados na rede edge global de servidores
(300+ cidades). Seus dados podem ser servidos a partir do datacenter
mais proximo, incluindo servidores em pais diferente do seu.
Salvaguardas:
- Cloudflare Data Processing Addendum
- Standard Contractual Clauses da Comissao Europeia
- Certificacoes SOC 2 Type II, ISO 27001, ISO 27018, PCI DSS
- Detalhes: https://www.cloudflare.com/trust-hub/gdpr/
```

### A.7 Atualizar Secao "Retencao"

Adicionar:

```
- **Conta de usuario:** enquanto ativa. Apos solicitacao de
  exclusao: janela de recuperacao de 30 dias, depois exclusao
  completa em ate 60 dias.
- **Backups automaticos:** ate 90 dias.
- **Logs operacionais e de seguranca:** 12 meses.
- **Dados compartilhados entre usuarios:** enquanto ao menos
  um usuario da relacao de compartilhamento mantiver a conta
  ativa e o item na sua colecao. Se todos excluirem, item e
  excluido.
- **Dados exportados via portabilidade:** entregues em ate 30
  dias. Copia da exportacao mantida por 5 anos para comprovacao.
```

### A.8 Substituir Secao "Direitos do titular" - subsecao "como exercer"

**Adicionar** apos a lista de direitos:

```
**Como voce pode exercer diretamente no aplicativo (sem precisar
de e-mail):**

- **Acesso:** Configuracoes -> Minha conta -> Ver meus dados
- **Portabilidade:** Configuracoes -> Minha conta -> Exportar dados
  (gera arquivo JSON ou CSV com todos os seus registros e link
  temporario para baixar imagens do R2)
- **Correcao:** editar os registros dentro do aplicativo normalmente
- **Revogacao de consentimento (analytics/ads):** Configuracoes
  -> Preferencias de privacidade
- **Exclusao:** Configuracoes -> Minha conta -> Excluir conta.
  Confirmacao dupla obrigatoria. Apos 30 dias de janela de
  recuperacao, exclusao completa e irreversivel.
```

### A.9 Adicionar nova Secao "Compartilhamento entre usuarios"

Inserir apos as secoes de dados e sub-processadores:

```
## Compartilhamento entre usuarios

O Aplicativo permite que voce compartilhe determinados dados
(ex.: registros de estoque) com outros usuarios. Ao compartilhar:

- Sua identidade e revelada aos usuarios com quem voce
  compartilha (identificador da conta e, opcionalmente,
  nome de exibicao que voce configure).
- Os dados compartilhados ficam acessiveis aos outros
  usuarios conforme as permissoes que voce definir (leitura
  ou edicao).
- Voce pode revogar acesso a qualquer momento em
  Configuracoes -> Compartilhamentos.
- Voce e responsavel pela legalidade e adequacao do conteudo
  que compartilha. Nao compartilhe dados pessoais de terceiros
  sem base legal apropriada.
- Se um usuario com quem voce compartilhou dados solicitar
  exclusao da conta dele, os dados compartilhados por voce
  permanecem sob seu controle, mas o vinculo de acesso e
  removido.
- Logs de compartilhamento (quem compartilhou o que com quem
  e quando) sao mantidos por 12 meses para fins de
  seguranca e resolucao de disputas.
```

### A.10 Atualizar Secao "Seguranca"

Substituir por:

```
## Seguranca

Adotamos as seguintes medidas:

**Dados no dispositivo:**
- Sandbox de aplicativo
- Criptografia de disco do sistema operacional (quando ativada)

**Dados em transito:**
- Comunicacao com Firebase, AdMob, RevenueCat, Cloudflare via
  HTTPS/TLS 1.2+

**Dados no servidor (Cloudflare R2 + banco):**
- Criptografia at-rest (AES-256) padrao do Cloudflare R2
- Acesso restrito por autenticacao com tokens JWT ou similares
- URLs de imagens sao pre-assinadas com expiracao (nao ha
  URL publica permanente)
- Autenticacao obrigatoria para leitura/escrita
- Rate limiting por conta contra abuso
- Logs de acesso mantidos por 12 meses

**Autenticacao:**
- Senhas armazenadas apenas via hash bcrypt/argon2 (ou
  gerenciadas pelo provedor de autenticacao escolhido)
- Suporte a autenticacao federada (Google Sign-In, Apple
  Sign-In) quando aplicavel
- Recuperacao de senha por e-mail com link de expiracao 1h

**Backups:**
- Backup automatico diario dos bancos, retido por 30 dias
- Backup semanal offsite, retido por 90 dias

**Nenhum sistema e 100% seguro.** Em caso de violacao com risco
relevante, notificaremos autoridade competente em ate 72 horas
(GDPR/UK GDPR) e titulares afetados dentro dos prazos legais
(LGPD art. 48; leis estaduais americanas).
```

### A.11 Adicionar Secao "Conta de usuario"

Inserir antes da Secao "Alteracoes desta Politica":

```
## Conta de usuario

**Criacao:** Para usar funcionalidades de sincronizacao,
compartilhamento ou backup em nuvem, e necessario criar conta.
Voce pode criar conta com:
- E-mail e senha
- Google Sign-In
- Apple Sign-In (obrigatorio em iOS se voce oferecer login
  federado por Google, per Apple guidelines)

**E-mail:** se voce optar por conta com e-mail, coletamos
apenas o e-mail (para autenticacao e comunicacoes essenciais
- recuperacao de senha, notificacoes de seguranca, mudancas
  materiais da politica). Nao usamos seu e-mail para marketing
  sem consentimento adicional.

**Login federado:** ao usar Google/Apple Sign-In, recebemos
apenas os campos minimos necessarios (identificador estavel +
e-mail, se voce autorizar). Nao recebemos senha nem outros
dados da sua conta Google/Apple.

**Encerramento:** voce pode excluir a conta a qualquer momento
em Configuracoes -> Minha conta -> Excluir conta. Apos
confirmacao, aplicamos janela de 30 dias de recuperacao,
depois exclusao completa em ate 60 dias.

**Dados apos exclusao:** logs de auditoria minimos podem ser
retidos por ate 12 meses para prevencao de fraude e
cumprimento de obrigacoes legais, anonimizados sempre que
possivel.
```

---

## PARTE B - SUBSTITUICOES E ADICOES NOS TERMOS DE USO (EULA)

### B.1 Adicionar Secao 2.5 "Conta de usuario"

Inserir apos Secao 2 (Licenca):

```
### 2.5 Conta de usuario e credenciais

Para usar funcionalidades opcionais (cloud sync, compartilhamento,
backup em nuvem), voce pode criar conta gratuita. Ao faze-lo:

- Fornecera informacoes verdadeiras e atualizadas.
- E responsavel por manter suas credenciais em sigilo.
- E responsavel por toda atividade realizada com sua conta.
- Notificara imediatamente por e-mail (suportccapps@gmail.com)
  qualquer uso nao autorizado.

O Desenvolvedor pode suspender ou encerrar contas em caso de:
- Violacao destes Termos
- Uso fraudulento ou abusivo
- Inatividade prolongada (>24 meses sem login)
- Ordem judicial ou legal obrigatoria

Voce pode encerrar a conta a qualquer momento em
Configuracoes -> Minha conta -> Excluir conta.
```

### B.2 Substituir Secao 5 "Conteudo do usuario"

**Substituir por:**

```
### 5.1 Conteudo local

Todo conteudo criado, importado ou gerado por voce no dispositivo
(notas, textos, imagens, arquivos) permanece de sua **propriedade
exclusiva**. Se voce nao ativar sync em nuvem, permanece apenas
no seu dispositivo, sem acesso pelo Desenvolvedor.

### 5.2 Conteudo enviado ao servidor (sync, backup, compartilhamento)

Ao ativar funcionalidades opcionais que envolvam upload:

- Voce **retem toda a propriedade** do conteudo.
- Voce concede ao Desenvolvedor uma **licenca minima, mundial,
  livre de royalties, nao exclusiva** para armazenar, transmitir,
  processar e exibir de volta o conteudo, exclusivamente com o
  proposito de operar as funcionalidades para voce e usuarios
  autorizados por voce a acessar.
- Essa licenca **cessa** com a exclusao do conteudo ou da conta.
- **O Desenvolvedor nao usa seu conteudo** para treinar modelos
  de IA, criar produtos derivados, exibir a outros usuarios alem
  dos autorizados por voce, ou monetizar de qualquer outra forma.

### 5.3 Responsabilidade do usuario pelo conteudo

Voce e o unico responsavel pela legalidade, veracidade e
adequacao do conteudo. Nao pode enviar ao servidor:
- Conteudo que infrinja direitos de terceiros (autor, marca,
  privacidade)
- Conteudo ilicito, difamatorio, discriminatorio ou pornografico
- Dados pessoais de terceiros sem base legal apropriada
- Malware, spam ou codigo malicioso

O Desenvolvedor pode remover conteudo em desconformidade
imediatamente, sem aviso previo, e pode suspender ou encerrar
contas reincidentes.
```

### B.3 Adicionar Secao 5.4 "Compartilhamento entre usuarios"

```
### 5.4 Compartilhamento entre usuarios

O Aplicativo permite compartilhar dados com outros usuarios
(ex.: colaborar em estoque). Ao compartilhar:

- Voce autoriza os usuarios que voce escolher a visualizar
  (e opcionalmente editar) o conteudo compartilhado.
- Voce pode revogar acesso a qualquer momento.
- Voce declara ter direito de compartilhar aquele conteudo
  (autor original ou detentor de licenca).
- O Desenvolvedor nao intermedia disputas entre usuarios;
  reservamos o direito de suspender acesso em casos de abuso
  reportado.

Usuarios com quem voce compartilhou podem, dentro dos limites
da permissao concedida, salvar copias, exportar ou compartilhar
com terceiros. Voce e responsavel por escolher com quem
compartilha e nivel de permissao concedido.
```

### B.4 Adicionar Secao 7.8 "Modelos de servico"

Inserir apos as secoes de assinaturas:

```
### 7.8 Uso do backend em plano gratuito vs pago

- **Plano gratuito:** limitado a X registros sincronizados
  e Y MB de armazenamento em nuvem.
- **Planos pagos (mensal/anual/vitalicio):** limites ampliados
  ou ilimitados conforme descricao na loja.
- Limites especificos e alteracoes futuras serao comunicados
  via tela de assinatura e nesta politica com pelo menos 30
  dias de antecedencia.

Se voce exceder o limite do plano gratuito, o Desenvolvedor
pode pausar novos uploads ate voce reduzir uso ou fazer
upgrade. Dados ja armazenados nao serao excluidos por essa razao.
```

### B.5 Adicionar Secao 8.5 "Disponibilidade do servico"

Antes da secao de garantias:

```
### 8.5 Disponibilidade

O Desenvolvedor busca manter os servicos de backend disponiveis,
mas nao garante disponibilidade continua ou livre de erros.
Manutencoes programadas serao comunicadas via banner in-app com
antecedencia razoavel. Interrupcoes nao programadas podem
ocorrer por causa de:

- Falhas em provedores de terceiros (Cloudflare, Google, Apple)
- Manutencao de emergencia
- Ataques ciberneticos
- Forca maior

Em nenhuma hipotese o Desenvolvedor responde por lucros
cessantes, perda de oportunidade ou danos indiretos decorrentes
de indisponibilidade do backend.

**Recomendacao critica:** faca backups locais periodicos dos
seus dados usando a funcionalidade de exportacao (Configuracoes
-> Exportar dados). O Desenvolvedor mantem backups internos,
mas nao substituem seu backup local.
```

### B.6 Ajustar Secao "Rescisao"

Adicionar:

```
Rescisao da conta:
- Iniciativa do usuario: janela de recuperacao de 30 dias,
  depois exclusao definitiva em ate 60 dias. Voce pode
  exportar dados a qualquer momento antes disso.
- Iniciativa do Desenvolvedor (violacao de Termos): notificacao
  por e-mail (se disponivel) ou banner in-app. Exclusao apos
  30 dias de janela para exportacao dos dados, salvo em casos
  de violacao grave que exijam suspensao imediata.
```

---

## PARTE C - TEXTOS IN-APP ADICIONAIS

### C.1 Tela de criacao de conta

```
Criar conta

Voce pode continuar usando o aplicativo sem conta, mas para
sincronizar entre dispositivos, fazer backup em nuvem e
compartilhar com outros usuarios, precisara de uma conta.

Escolha como criar sua conta:

[  ] Continuar com Google
[  ] Continuar com Apple (iOS)
[  ] Continuar com e-mail e senha

Coletaremos:
- E-mail (para recuperacao e comunicacoes essenciais)
- Identificador estavel da sua conta Google/Apple (se usar
  login federado)

Nao usaremos seu e-mail para marketing sem consentimento.

Ao criar conta, voce concorda com nossos Termos de Uso e
Politica de Privacidade.

[Criar conta]  [Voltar]
```

### C.2 Tela de exportar dados (portabilidade)

```
Exportar meus dados

Voce pode baixar uma copia de todos os seus dados a qualquer
momento.

[Baixar dados agora]

Preparamos um arquivo ZIP contendo:
- backup.json - todos os seus registros
- images/ - todas as imagens que voce enviou
- shares.json - historico de compartilhamentos
- README.txt - instrucoes de como reimportar

Link para download por 24 horas apos gerado. Copia mantida
em nossos registros por 5 anos para comprovacao de atendimento
a requisicao de portabilidade.

Ultima exportacao: [DATA]
```

### C.3 Tela de excluir conta

```
Excluir minha conta

ATENCAO: Esta acao e IRREVERSIVEL apos 30 dias.

O que sera excluido:
- Sua conta e credenciais
- Todos os seus dados sincronizados
- Todas as imagens no Cloudflare R2
- Historico de compartilhamentos
- Preferencias e configuracoes

O que sera mantido:
- Logs de seguranca minimos por 12 meses (anonimizados)
- Comprovantes de compra (obrigacao fiscal - 5 anos)
- Copia da requisicao de exclusao (comprovacao LGPD/GDPR)

Voce tera 30 dias apos confirmar para reverter esta acao
fazendo login novamente. Apos 30 dias, exclusao definitiva.

Ja exportou seus dados? [Exportar antes]

[Digite EXCLUIR para confirmar]:  __________

[Confirmar exclusao]  [Cancelar]
```

### C.4 Aviso para compartilhamento

Ao iniciar compartilhamento com outro usuario:

```
Compartilhar [nome do item]

Voce vai compartilhar este item com outros usuarios.

Ao compartilhar:
- Sua identidade sera visivel aos usuarios com quem voce
  compartilha
- Eles poderao [ler / editar] este item
- Voce pode revogar acesso a qualquer momento
- Nao compartilhe dados pessoais de terceiros sem autorizacao

Compartilhar com:
[e-mail ou nome de usuario]

Permissao:  [Leitura]  [Edicao]

[Compartilhar]  [Cancelar]
```

---

## PARTE D - CHECKLIST TECNICO DE IMPLANTACAO

### D.1 Cloudflare

- [ ] Criar conta Cloudflare (gratis para R2 com limite generoso).
- [ ] Aceitar Cloudflare DPA em https://www.cloudflare.com/cloudflare-customer-dpa/
- [ ] Configurar R2 bucket com criptografia at-rest (default).
- [ ] **Nao habilitar** URLs publicas para o bucket R2 - use
      Workers para gerar URLs pre-assinadas com expiracao.
- [ ] Ativar CORS apenas para dominios necessarios.
- [ ] Configurar retencao (versionamento se quiser rollback).
- [ ] Adicionar Cloudflare como sub-processador na sua
      Politica de Privacidade.

### D.2 Banco de dados

Escolher entre:

| Opcao | Prós | Contras | Custo |
|---|---|---|---|
| Cloudflare D1 | Mantem tudo Cloudflare, edge-native | Beta ainda; limites de scale | Gratis ate 5GB |
| Supabase | PostgreSQL + auth + storage integrados | Adiciona vendor | Gratis ate 500MB |
| Turso | libSQL edge-native | Menos maduro | Gratis ate 9GB |
| Neon | PostgreSQL serverless com bom pricing | Adiciona vendor | Gratis ate 500MB |
| PlanetScale | MySQL serverless | Free tier limitado | Free tier reduzido |

**Recomendado:** Cloudflare D1 se dados forem simples/pequenos; Supabase se precisar de recursos avancados (funcoes, realtime, RLS).

### D.3 Autenticacao

**Recomendado:** Firebase Authentication (voce ja usa Firebase, so ativar).

Passos:
- [ ] Firebase Console -> Authentication -> Enable providers
      (Email/Password + Google + Apple).
- [ ] Configurar templates de e-mail de recuperacao no
      Firebase Console em portugues, ingles e outros idiomas.
- [ ] Implementar SDK no app.
- [ ] Definir domain de Continue URL para links de e-mail
      (obrigatorio hospedar).
- [ ] Rate limiting no server side.

**Politica de senhas** (obrigatoria em ToS):
- Minimo 8 caracteres
- Ao menos 1 letra e 1 numero
- Bloquear senhas em listas de vazamento (usar Have I Been
  Pwned API ou similar)

### D.4 Endpoints obrigatorios para direitos do titular

- [ ] `GET /api/user/data` - retorna todos os dados do usuario
      em JSON (right to know / access)
- [ ] `GET /api/user/export` - gera ZIP com JSON + imagens
      + link expiravel (right to portability)
- [ ] `POST /api/user/delete` - inicia processo de exclusao
      (right to delete)
- [ ] `POST /api/user/correct` - permite correcao de campos
      (right to correct)
- [ ] `POST /api/user/consent` - registra/retira consentimento

Todos os endpoints com autenticacao obrigatoria e log auditavel.

### D.5 Backup e retencao

- [ ] Backup automatico diario do banco (Cloudflare D1 tem
      backup built-in; se usar Supabase, ativar Point-in-Time
      Recovery).
- [ ] Backup semanal do R2 para outro bucket ou provedor
      (Cloudflare cross-region).
- [ ] Documentar politica de retencao no ROPA.
- [ ] Script automatizado de exclusao apos 30 dias da
      solicitacao (soft delete -> hard delete).

### D.6 Monitoramento e logs

Considere adicionar sub-processadores:

- **Sentry** (crash reporting server-side) - adicionar como
  sub-processador se implementar
- **Cloudflare Logs / Workers Analytics** - default, ja
  coberto pelo DPA Cloudflare
- **PostHog / Amplitude** - se quiser analytics de produto
  server-side (adicionar como sub-processador)

Cada novo servico = novo sub-processador na Politica de
Privacidade, mais 30 dias de aviso antes de ativar.

### D.7 Compliance

- [ ] Atualizar ROPA com novos tratamentos (sync, share, auth).
- [ ] Data Safety form da Play: marcar coleta de e-mail,
      account info, user-generated content, shared with other
      users. Marcar "Data is encrypted in transit" e
      "Data is encrypted at rest".
- [ ] App Privacy label da Apple: adicionar Email Address,
      User Content, Contacts (se houver menciao a outros
      usuarios).
- [ ] Se compartilhamento gerar UGC (user-generated content)
      publico, ativar processo de moderacao (mesmo que manual
      inicialmente).

### D.8 Testes antes do lancamento

- [ ] Fluxo de criacao de conta com todos os providers.
- [ ] Fluxo de exclusao de conta com todos os dados sendo
      removidos corretamente.
- [ ] Fluxo de exportacao produzindo ZIP valido.
- [ ] Fluxo de compartilhamento com revogacao.
- [ ] Rate limiting funcionando.
- [ ] Backup automatico e restore testados.
- [ ] Logs de acesso funcionando.
- [ ] Notificacao de breach - simular incidente e verificar
      que voce consegue notificar autoridade em 72h.

---

## PARTE E - IMPACTO EM CADA VERSAO

### Versao 1 (Brasil somente)

- Novo: seus obrigacoes LGPD aumentam (art. 46 seguranca,
  art. 48 breach notification, art. 50 governanca).
- Considerar formalizar ROPA (art. 37).
- Se atingir escala relevante (>50k usuarios), considerar
  encarregado (DPO) formal - pode ser voce mesmo mas com
  designacao escrita.

### Versao 2 (Brasil + EUA)

- CCPA: adicionar Email Address como categoria de PI
  coletada; adicionar toggle Do Not Sell/Share nao aplica a
  este dado (pois nao vendemos), mas mencionar transparencia.
- CalOPPA: se coletar e-mail de residentes California, precisa
  seguir tambem CalOPPA (essencialmente mesma coisa que
  fazemos ja).
- Se app puder ser usado por criancas <13 acidentalmente
  com conta, restringir criacao de conta por idade (COPPA).

### Versao 3 (Brasil + UE)

- **Autenticacao e conta = base legal contract**, nao consent.
  Nao dispara UMP.
- **Sync/backup em nuvem = base legal contract** se for
  necessario para funcionalidade contratada.
- **Compartilhamento entre usuarios = base legal contract**.
- Direito ao esquecimento (art. 17) se torna operacionalmente
  critico - endpoint de exclusao **precisa funcionar**.
- Right to data portability (art. 20) exige formato estruturado
  legivel por maquina - JSON e adequado.
- Se armazenar e-mail, dado se torna diretamente identificavel;
  DPIA (Data Protection Impact Assessment) pode ser
  necessario se escala for grande e/ou dados forem sensiveis
  (art. 35). Para seu perfil, provavelmente nao obrigatorio
  mas fazer um DPIA basico e prudente.

### Versao 4 (Global)

- Aplicar tudo acima.
- CCPA + GDPR + LGPD sobre dados de conta agora requerem
  processos operacionais rigorosos.
- Considerar contratar servico de compliance/DPO externo
  quando escalar (>50k contas ativas).
- Adicionar seguro de responsabilidade cibernetica (Cyber
  Insurance) - custo tipico R$ 500-2.000/mes para pequeno
  desenvolvedor.

---

## PARTE F - RISCOS ESPECIFICOS DO CENARIO

| Risco | Probabilidade | Mitigacao |
|---|---|---|
| Vazamento de banco / R2 | Baixa (Cloudflare tem seguranca alta) | Criptografia + acesso restrito + monitoramento + breach protocol |
| Ataque de credenciais (credential stuffing) | Media | Rate limiting + 2FA opcional + Have I Been Pwned |
| Usuario compartilha dado pessoal de terceiro sem base legal | Media | Termos + moderacao + capacidade de remocao |
| Reclamacao de direito ao esquecimento nao atendido | Baixa se endpoint funciona | Endpoint testado + prazo cumprido |
| Descontinuacao do servico com vitalicios ativos | Baixa | Manter backend por >2 anos apos vender vitalicio; se descontinuar, permitir exportacao final |
| Custos de Cloudflare/servidores excederem receita | Media | Rate limiting agressivo em plano gratuito |

---

## PARTE G - CUSTO ADICIONAL DO BACKEND

| Item | Custo unico | Recorrente estimado (10k users) |
|---|---|---|
| Cloudflare R2 | Gratis | Gratis ate 10GB, depois USD 0.015/GB |
| Cloudflare D1 | Gratis | Gratis ate 5GB |
| Cloudflare Workers | Gratis | Gratis ate 100k req/dia |
| Firebase Auth | Gratis | Gratis ate 50k MAU |
| Monitoramento (Sentry) | Gratis | Free tier suficiente inicialmente |
| Backup offsite | R$ 0 | R$ 0 (Cloudflare Cross-region gratis) |
| Cyber insurance (opcional) | R$ 0 | R$ 500-2.000/mes |
| Revisao juridica adicional | R$ 500-1.500 | R$ 500/ano |
| Tempo de dev (implantacao) | 40-100h | Manutencao 4-8h/mes |

Total estimado para lancar backend:
- **Investimento inicial:** R$ 500-2.000 (juridico) + 40-100 horas de dev
- **Custo mensal recorrente:** R$ 0-200/mes ate escalar

Ao escalar (>50k users ativos com sync), custos Cloudflare tendem a ficar em USD 20-100/mes para o cenario descrito.

---

## PARTE H - QUANDO USAR ESTE ANEXO

Voce ativa este anexo **NO DIA** em que:

- Deploy do backend for para producao
- OU aparecer primeiro botao "Criar conta" no app disponivel na loja
- OU primeiro upload para R2 for feito por usuario real

Antes disso, mantenha as versoes originais (que dizem "sem
backend"). Se voce criar backend em staging/desenvolvimento
mas ainda nao tornar publico, nao precisa atualizar a politica.

**Regra pratica:** politica precisa refletir o que existe hoje,
nao o que existe em ambiente de desenvolvimento.

---

*Aviso: este anexo e um modelo tecnico e juridico. Antes de
lancar backend com dados de usuarios reais, faca revisao
juridica dedicada - especialmente para features de
compartilhamento entre usuarios, que introduzem complexidade
consumerista e de responsabilidade civil adicional.*
