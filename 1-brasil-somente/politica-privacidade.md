# POLÍTICA DE PRIVACIDADE

**Versão:** 3.0
**Data de vigência:** 11 de dezembro de 2026
**Última atualização:** 11 de dezembro de 2026

## 1. Identificação do Controlador

Esta Política descreve como Cristian Wesley Correia de Oliveira ("Desenvolvedor", "nós"), pessoa física, trata dados pessoais dos usuários ("você", "Usuário") dos aplicativos móveis por ele publicados na Google Play e, futuramente, na Apple App Store (cada um, "Aplicativo").

- **Controlador:** Cristian Wesley Correia de Oliveira (pessoa física, desenvolvedor autônomo)
- **Contato e canal de requisições de titular:** suportccapps@gmail.com
- **País de estabelecimento:** Brasil
- **Escopo geográfico desta versão:** operação exclusiva no Brasil

**Estrutura de acesso.** Atualmente, o Desenvolvedor opera como profissional autônomo sem colaboradores. Caso venha a contratar colaboradores que necessitem acessar dados pessoais, aplicará acordo de confidencialidade e limitação de acesso. Esta Política será atualizada para refletir qualquer alteração.

## 2. Escopo

Aplica-se a todos os Aplicativos publicados pelo Desenvolvedor neste escopo Brasil-somente. Não abrange serviços de terceiros (Google, Apple, Firebase, AdMob, RevenueCat, Cloudflare e demais listados), regidos por suas próprias políticas linkadas ao longo deste documento.

Alguns Aplicativos (em especial o **EstoqueFácil**) oferecem funcionalidades **opcionais** de conta em nuvem, sincronização, compartilhamento de lojas e armazenamento de imagens em servidores do Desenvolvedor (API `estoquefacil-api` com banco PostgreSQL e armazenamento de objetos, por exemplo Cloudflare R2). Outros Aplicativos podem permanecer apenas locais e/ou com backup no Google Drive do usuário (seção 4.8).

## 3. Definições

- **Dados pessoais:** informação relacionada a pessoa natural identificada ou identificável (LGPD art. 5º I).
- **Tratamento:** toda operação com dados pessoais.
- **Titular:** você, a quem os dados se referem.
- **Controlador:** o Desenvolvedor, que decide sobre o tratamento.
- **Operador / sub-processador:** terceiro que trata dados em nome do Controlador.
- **Conta em nuvem:** cadastro autenticado nos servidores do Desenvolvedor para usar sync, compartilhamento de lojas ou armazenamento remoto.
- **Organização / loja de titularidade:** organização e lojas de estoque das quais você é proprietário na nuvem.
- **Membro / convidado:** usuário com acesso a loja de terceiros via convite, sem ser o proprietário.

## 4. Dados Coletados e Onde Ficam

### 4.1 Dados armazenados no seu dispositivo

Todo conteúdo criado localmente no Aplicativo (textos, notas, registros de estoque, imagens, arquivos, configurações) é gravado em banco SQLite e no sistema de arquivos do dispositivo.

Se você **não ativar** as funcionalidades de sincronização em nuvem, conta ou compartilhamento, esses dados permanecem exclusivamente no seu dispositivo, sem transmissão para servidores do Desenvolvedor.

Ao desinstalar o Aplicativo, esses dados locais são apagados, salvo se você tiver feito backup no dispositivo, ativado o backup opcional no Google Drive (seção 4.8) ou sincronizado cópias na nuvem do Desenvolvedor (seção 4.7).

**Importante:** a exclusão da conta em nuvem **não apaga** automaticamente o SQLite nem demais dados offline no dispositivo. Para removê-los, desinstale o Aplicativo ou limpe os dados do app nas configurações do sistema.

### 4.2 Telemetria de uso - Google Analytics for Firebase

O Aplicativo utiliza Google Analytics for Firebase para nos ajudar a entender como é usado e melhorá-lo:

| Campo | Exemplo | Finalidade |
|---|---|---|
| App Instance ID | identificador aleatório gerado pelo SDK | distinguir instalações |
| Eventos de uso | tela aberta, botão clicado, tempo de sessão | melhorar UX |
| Dispositivo | modelo, sistema operacional, versão do app, idioma | diagnóstico técnico |
| Localização aproximada | país e cidade derivados do IP (não GPS) | estatísticas agregadas |
| Firebase Installation ID | identificador para entrega de configurações | operação do SDK |

**Não coletamos** por meio do Analytics (salvo seções 4.7 e 4.8, se você ativar conta em nuvem ou backup no Google Drive): nome, e-mail, telefone, coordenadas GPS precisas, contatos, fotos, arquivos do dispositivo ou histórico de navegação fora do Aplicativo — ressalvado o que você enviar voluntariamente à nuvem.

Retenção Firebase: 14 meses (padrão; pode ser reduzido para 2 meses mediante solicitação).

- Política do Google/Firebase: https://policies.google.com/privacy
- Como o Firebase trata dados: https://firebase.google.com/support/privacy

### 4.3 Publicidade - Google AdMob

O Aplicativo exibe anúncios servidos por **Google AdMob**, que podem ser **personalizados** com base em seus interesses inferidos. Dados coletados pelo AdMob:

- Android Advertising ID (AAID) - identificador redefinível nas configurações do Android.
- IP truncado, país e idioma.
- Modelo do dispositivo, sistema operacional, versão do app.
- Interações com anúncios (impressões, cliques).
- Dados agregados de perfil publicitário mantidos pela Google.

**Como desativar anúncios personalizados:**
- Android: Configurações -> Google -> Anúncios -> **Excluir/Redefinir ID de publicidade** ou **Desativar personalização de anúncios**.
- Você também pode assinar qualquer plano pago (mensal, anual ou vitalício) para remover anúncios completamente.

Política de privacidade do Google: https://policies.google.com/privacy
Como o Google usa dados quando você usa apps de parceiros: https://policies.google.com/technologies/partner-sites

### 4.4 Gestão de assinaturas - RevenueCat

Para gerenciar compras e assinaturas, usamos **RevenueCat, Inc.** (San Francisco, EUA). Dados tratados:

- App User ID (identificador anônimo gerado pelo SDK).
- País, moeda, produto adquirido, status da assinatura.
- Data de compra, renovação, cancelamento.
- Plataforma de origem (Google Play Billing / Apple StoreKit).

Não enviamos seu e-mail, nome ou outros identificadores pessoais para o RevenueCat, salvo se um vínculo técnico futuro for necessário e esta Política for atualizada.

- Política de privacidade RevenueCat: https://www.revenuecat.com/privacy
- Data Processing Addendum: https://www.revenuecat.com/dpa

### 4.5 Compras e pagamentos

Suas compras são intermediadas por Google Play Billing (Android) ou Apple StoreKit (iOS futuro). O Desenvolvedor **não tem acesso** a número de cartão, dados bancários ou outros dados financeiros - eles ficam com Google/Apple conforme políticas próprias das lojas.

### 4.6 Dados que NÃO coletamos

- Coordenadas GPS precisas
- Dados de saúde ou biometria
- Contatos, ligações ou mensagens
- Histórico de navegação fora do Aplicativo
- Dados financeiros (número de cartão) - ficam com Google/Apple

### 4.7 Dados armazenados nos nossos servidores (funcionalidades opcionais)

Ao criar conta e ativar sincronização em nuvem, backup em nuvem do Desenvolvedor ou compartilhamento de lojas/catálogo (cenário do EstoqueFácil e apps equivalentes), os seguintes dados podem ser transmitidos aos nossos servidores (API `estoquefacil-api`, banco **PostgreSQL** e armazenamento de objetos do Desenvolvedor, por exemplo **Cloudflare R2**):

**Conta de usuário (necessária para o backend):**
- Identificador da conta (e-mail e/ou identificador estável do login federado, ex.: Google)
- Nome de exibição, se informado
- Data de criação da conta
- Último acesso
- Preferências de sincronização e escopo de loja ativa

**Dados sincronizados / de catálogo:**
- Registros de organização, lojas, produtos, categorias, estoque, pedidos e demais entidades do domínio sincronizadas
- Metadados (data de criação/atualização, autor da alteração, versão)
- Referências a arquivos armazenados no armazenamento de objetos

**Imagens e arquivos:**
- Armazenados no **armazenamento de objetos do Desenvolvedor (ex.: Cloudflare R2)**
- Cada arquivo recebe identificador aleatório; não se usa o nome original do arquivo como URL pública permanente
- Acesso restrito por autenticação (URLs assinadas com expiração, quando aplicável)

**Compartilhamento entre usuários (lojas / membros):**
- Lista de lojas e itens compartilhados
- Identificadores de contas convidadas e papéis/permissões
- Logs de acessos e modificações (auditoria e segurança)

**Retenção no servidor:**
- Enquanto a conta estiver ativa
- Após exclusão da conta: exclusão **imediata e irreversível** dos dados de nuvem de sua titularidade (organizações, lojas e catálogo de que você seja proprietário), observadas cópias técnicas de backup e logs mínimos abaixo
- Cópias em backup técnico: até 90 dias
- Logs operacionais e de segurança: até 12 meses
- Comprovantes de compra / obrigações fiscais: até 5 anos

### 4.8 Backup opcional no Google Drive (alguns Aplicativos)

Alguns Aplicativos oferecem backup na **sua** conta Google Drive (hoje: Orçamento Fácil e Recibo Pagamento Fácil; outros Aplicativos do Desenvolvedor podem passar a oferecer o mesmo recurso). É **opcional** e **desligado** até você conectar a conta Google dentro do Aplicativo. Esse recurso é **independente** da conta em nuvem do Desenvolvedor (seção 4.7).

**O que acontece se você conectar:**

- O Aplicativo pede permissão Google Sign-In com escopo limitado (`drive.file`): só arquivos que o próprio Aplicativo criar, não o restante do seu Drive.
- Uma cópia do conteúdo local (registros, textos, imagens/arquivos que o Aplicativo já guarda no dispositivo) é enviada para uma pasta de backup na **sua** conta Google Drive.
- Se você ligar o backup automático, o Aplicativo pode enviar cópias periódicas (na prática, no máximo cerca de uma vez por dia, quando houver mudança e, nos apps atuais, com plano premium ativo).
- O e-mail e o identificador da conta Google conectada ficam **só no seu dispositivo**, para mostrar qual conta está vinculada.

**O que o Desenvolvedor NÃO faz (neste recurso de Drive):**

- Não recebe esses arquivos em servidor próprio.
- Não lê, não indexa e não usa o conteúdo do backup.
- Não tem acesso a sua senha Google.

**Quem controla o arquivo no Drive:** você e o Google, conforme a política da Google. Você pode desconectar a conta no Aplicativo e/ou apagar a pasta/arquivos no Drive. Desconectar não apaga automaticamente os arquivos já enviados ao Drive.

Política de privacidade do Google: https://policies.google.com/privacy
Termos do Google Drive: https://www.google.com/drive/terms-of-service/

## 5. Bases Legais (LGPD art. 7º)

| Finalidade | Base legal |
|---|---|
| Funcionamento do Aplicativo | Execução de contrato (VI) |
| Analytics agregado | Legítimo interesse (IX) |
| Publicidade personalizada padrão | Legítimo interesse (IX) - usuário pode se opor via desativação de personalização |
| Processamento de compra/assinatura | Execução de contrato (VI) |
| Backup opcional no Google Drive | Consentimento (I) - você conecta a conta Google; pode revogar desconectando |
| Sincronização em nuvem (opcional) | Consentimento (I) - opt-in explícito / execução de contrato (VI) conforme o fluxo |
| Compartilhamento entre usuários / lojas | Execução de contrato (VI) |
| Autenticação / gerenciamento de conta | Execução de contrato (VI) |
| Prevenção de fraude / segurança do servidor | Legítimo interesse (IX) |
| Melhoria e correção de bugs | Legítimo interesse (IX) |
| Cumprimento de obrigação legal (fisco, autoridades) | Obrigação legal (II) |
| Exercício de direitos em processo | Exercício regular de direito (VI) |

## 6. Compartilhamento com Terceiros / Sub-processadores

Compartilhamos dados apenas com os sub-processadores listados. Não vendemos, alugamos nem negociamos seus dados.

| Sub-processador | Finalidade | Localização | Política |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetria | EUA + servidores globais | https://policies.google.com/privacy |
| Google LLC (AdMob) | Publicidade | EUA + servidores globais | https://policies.google.com/privacy |
| Google LLC (Play Billing) | Cobrança Android | Global | https://policies.google.com/privacy |
| Google LLC (Sign-In + Drive) - se você ativar o backup no Drive | Armazenamento do backup na sua conta Drive | EUA + servidores globais | https://policies.google.com/privacy |
| Google LLC (Google Sign-In) - se você usar login federado na conta em nuvem | Autenticação federada | EUA + servidores globais | https://policies.google.com/privacy |
| Apple Inc. (StoreKit) - quando iOS estiver ativo | Cobrança iOS | Global | https://www.apple.com/legal/privacy |
| Apple Inc. (Sign in with Apple) - quando oferecido | Autenticação federada | Global | https://www.apple.com/legal/privacy |
| RevenueCat, Inc. | Gestão de assinaturas | EUA | https://www.revenuecat.com/privacy |
| Cloudflare, Inc. (R2 / Workers, se aplicável) | Armazenamento de imagens/arquivos e infraestrutura de borda | EUA + rede edge global | https://www.cloudflare.com/privacypolicy/ |

O backend próprio (`estoquefacil-api` + PostgreSQL) é operado pelo Desenvolvedor; provedores de hospedagem de banco/computação eventualmente utilizados serão tratados como operadores e esta tabela será atualizada com pelo menos 30 dias de antecedência quando houver novo sub-processador material.

## 7. Transferência Internacional de Dados

Ao usar serviços do Google, AdMob, RevenueCat, Cloudflare e, se você ativar, Google Drive ou login federado, dados de telemetria, assinatura, autenticação, arquivos e/ou backup podem ser processados em infraestrutura global, incluindo Estados Unidos. A LGPD (art. 33, II) permite transferência internacional com base em garantias contratuais oferecidas pelos operadores. As políticas de privacidade linkadas acima descrevem essas garantias.

**Cloudflare** processa dados na rede edge global de servidores. Seus arquivos e metadados podem ser servidos a partir do datacenter mais próximo, inclusive em país diferente do seu. Salvaguardas típicas incluem Data Processing Addendum, cláusulas contratuais padrão quando aplicáveis e certificações (ex.: SOC 2 Type II, ISO 27001). Detalhes: https://www.cloudflare.com/trust-hub/gdpr/

Ao usar o Aplicativo, você reconhece essa transferência.

## 8. Retenção

- **Dados no seu dispositivo:** permanecem até você excluir ou desinstalar. A exclusão da conta em nuvem **não** limpa o SQLite local.
- **Dados de Analytics (Firebase):** 14 meses (padrão).
- **Dados de assinatura (RevenueCat + lojas):** enquanto durar entitlement ativo + 5 anos após término (obrigação fiscal e comprovação contratual - CC art. 205 e regulamentações fiscais).
- **Conta de usuário e dados de nuvem de titularidade:** enquanto a conta estiver ativa. Após solicitação/confirmação de exclusão: exclusão **imediata e irreversível** dos dados de nuvem de organizações/lojas/catálogo de que você seja proprietário, sem janela de desfazer. Cópias técnicas de backup podem persistir até 90 dias; logs operacionais/segurança até 12 meses; comprovantes fiscais até 5 anos.
- **Dados compartilhados / lojas de terceiros:** se você for apenas membro, a exclusão da sua conta remove o vínculo de acesso; o estoque e o catálogo dos proprietários permanecem sob controle deles.
- **Backup no Google Drive (se ativado):** os arquivos ficam na sua conta Drive até você apagá-los lá. No dispositivo, e-mail/ID da conta Google conectada ficam até você desconectar ou desinstalar.
- **Dados exportados via portabilidade:** entregues em prazo razoável (até 15 dias na prática operacional, alinhado à LGPD). Cópia da exportação pode ser mantida por até 5 anos para comprovação do atendimento.
- **Requisições de titular:** 5 anos para demonstrar cumprimento.

## 9. Direitos do Titular (LGPD art. 18)

Você pode exercer, gratuitamente, os seguintes direitos:

- Confirmação da existência de tratamento
- Acesso aos dados
- Correção de dados incompletos, inexatos ou desatualizados
- Anonimização, bloqueio ou eliminação de dados
- Portabilidade
- Informação sobre entidades com as quais compartilhamos dados
- Revogação de consentimento
- Oposição a tratamento realizado com base em outra hipótese legal
- Peticionar perante a ANPD

**Como você pode exercer diretamente no aplicativo (quando a conta em nuvem estiver disponível):**

- **Acesso:** Configurações -> Minha conta -> Ver meus dados (ou fluxo equivalente)
- **Portabilidade:** Configurações -> Minha conta -> Exportar dados (arquivo estruturado, ex.: JSON/CSV, e links temporários para imagens quando houver)
- **Correção:** editar os registros dentro do Aplicativo normalmente
- **Revogação de consentimento (analytics/ads):** Configurações -> Preferências de privacidade
- **Exclusão:** Configurações -> Minha conta -> Excluir conta. Confirmação reforçada (incluindo digitar **EXCLUIR**). A exclusão dos dados de nuvem de sua titularidade é **imediata e irreversível**

**Também por e-mail:** envie para **suportccapps@gmail.com** com assunto "Requisição de Titular LGPD".

**Prazo de resposta:** 15 dias corridos (LGPD art. 19), ressalvada a exclusão imediata de conta/dados de titularidade quando o fluxo in-app estiver disponível e confirmado.

**Verificação de identidade:** para localizar seus dados de Analytics, informe o **App Instance ID** exibido na tela "Sobre" do Aplicativo. Para conta em nuvem, a autenticação na própria conta (ou o e-mail cadastrado) serve como verificação.

## 10. Compartilhamento entre usuários

O Aplicativo pode permitir que você compartilhe determinados dados (ex.: lojas e catálogo de estoque) com outros usuários. Ao compartilhar:

- Sua identidade é revelada aos usuários com quem você compartilha (identificador da conta e, opcionalmente, nome de exibição).
- Os dados compartilhados ficam acessíveis conforme as permissões definidas (leitura, edição, gestão de acesso etc.).
- Você pode revogar acesso a qualquer momento, quando o Aplicativo oferecer a gestão de membros/convites.
- Você é responsável pela legalidade e adequação do conteúdo que compartilha. Não compartilhe dados pessoais de terceiros sem base legal apropriada.
- Se um usuário com quem você compartilhou solicitar exclusão da conta dele: (a) se ele for apenas membro, remove-se o vínculo de acesso e o seu estoque permanece; (b) se ele for proprietário de organização/loja, aplica-se a exclusão imediata dos dados de titularidade dele.
- Logs de compartilhamento (quem acessou/alterou o quê e quando) podem ser mantidos por até 12 meses para segurança e resolução de disputas.

## 11. Menores de Idade (LGPD art. 14)

O Aplicativo **não é direcionado a menores** e não coleta dados de crianças (menores de 12 anos) ou adolescentes (menores de 18) sem consentimento parental verificável. Se identificarmos coleta inadvertida, excluiremos os dados em até 30 dias após ciência. Pais ou responsáveis podem solicitar exclusão via suportccapps@gmail.com.

## 12. Segurança

Adotamos as seguintes medidas:

**Dados no dispositivo:**
- Sandbox de aplicativo
- Criptografia de disco do sistema operacional (quando ativada)

**Dados em trânsito:**
- Comunicação com Firebase, AdMob, RevenueCat, Google APIs, Cloudflare e a API do Desenvolvedor via HTTPS/TLS 1.2+

**Dados no servidor (API + PostgreSQL + armazenamento de objetos):**
- Criptografia em trânsito; criptografia at-rest conforme capacidades do provedor (ex.: AES-256 no Cloudflare R2)
- Acesso restrito por autenticação com tokens JWT ou equivalentes
- URLs de imagens pré-assinadas com expiração quando aplicável (sem URL pública permanente desnecessária)
- Autenticação obrigatória para leitura/escrita de dados de conta
- Rate limiting por conta contra abuso
- Logs de acesso mantidos por até 12 meses

**Autenticação:**
- Senhas armazenadas apenas via hash seguro (ex.: bcrypt/argon2), quando houver login por e-mail/senha
- Autenticação federada (Google Sign-In; Sign in with Apple quando aplicável)
- Recuperação de senha por e-mail com link de expiração curta, quando o fluxo existir

**Backups:**
- Backups técnicos do banco podem ser retidos por períodos limitados (até 90 dias no total das cópias de segurança)

**Nenhum sistema é 100% seguro.** Em caso de incidente com risco relevante, notificaremos a ANPD e titulares afetados nos prazos legais (LGPD art. 48).

## 13. Conta de usuário

**Criação:** Para usar funcionalidades de sincronização, compartilhamento de lojas ou armazenamento em nuvem do Desenvolvedor, é necessário criar conta. Você pode criar conta com:

- E-mail e senha (quando disponível)
- Google Sign-In
- Sign in with Apple (quando o Aplicativo oferecer login federado por Google em iOS, conforme diretrizes da Apple)

**E-mail:** se você optar por conta com e-mail, coletamos o e-mail para autenticação e comunicações essenciais (recuperação de senha, notificações de segurança, mudanças materiais desta Política). Não usamos seu e-mail para marketing sem consentimento adicional.

**Login federado:** ao usar Google/Apple Sign-In, recebemos apenas os campos mínimos necessários (identificador estável + e-mail, se você autorizar). Não recebemos sua senha nem outros dados da sua conta Google/Apple.

**Encerramento:** você pode excluir a conta a qualquer momento em Configurações -> Minha conta -> Excluir conta (ou fluxo equivalente). Após confirmação reforçada (incluindo digitar **EXCLUIR**):

- A exclusão é **imediata e irreversível** quanto aos dados de nuvem de **sua titularidade** (organizações, lojas e catálogo de que você seja proprietário), inclusive imagens associadas no armazenamento de objetos.
- Se você for **apenas membro** de lojas de terceiros, remove-se somente o vínculo/acesso; o estoque dos proprietários permanece.
- O SQLite e demais dados **offline no dispositivo não são apagados** por essa exclusão.
- Logs mínimos de auditoria/segurança podem ser retidos por até 12 meses; comprovantes de compra, conforme obrigação legal, por até 5 anos — anonimizados sempre que possível.

## 14. Cookies e Identificadores

O Aplicativo não usa cookies web. Utiliza os seguintes identificadores móveis e de conta:

- **App Instance ID** (Firebase) - pseudonimizado, redefinido a cada reinstalação.
- **Firebase Installation ID** - para entrega de configurações.
- **Android Advertising ID (AAID)** - redefinível pelo usuário nas configurações do Android; usado por AdMob.
- **Original App User ID** (RevenueCat) - vinculado a sua assinatura.
- **E-mail / ID da conta Google** (no dispositivo, se conectar backup no Drive; e/ou na nuvem, se criar conta).
- **Identificadores de conta em nuvem** (ID interno, tokens de sessão/refresh) quando você autenticar no backend.

## 15. Alterações desta Política

Podemos atualizar esta Política. Alterações materiais serão comunicadas por banner in-app na próxima abertura, com destaque para os pontos modificados. A data de vigência no topo indica a versão em vigor. O histórico de versões fica publicado junto com este documento, na página de histórico do site legal.

## 16. Autoridade Supervisora

**Autoridade Nacional de Proteção de Dados (ANPD)** - https://www.gov.br/anpd

Você tem direito de peticionar perante a ANPD caso entenda que seus direitos foram violados.

## 17. Contato

Para dúvidas sobre esta Política ou exercício de direitos: **suportccapps@gmail.com**

## 18. Lei Aplicável e Foro

Esta Política é regida pelas leis do Brasil. Foro da comarca de Fortaleza/CE, com ressalva do direito do consumidor de escolher o foro do próprio domicílio (CDC art. 101, I).

---

*Aviso: este documento é um modelo e não substitui aconselhamento jurídico individualizado. Recomenda-se revisão por advogado(a) antes da publicação, especialmente para casos de tratamento intensivo, contas em nuvem e compartilhamento entre usuários.*
