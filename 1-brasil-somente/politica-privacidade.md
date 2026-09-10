# POLITICA DE PRIVACIDADE

**Versao:** 2.1
**Data de vigencia:** [DATA DE PUBLICACAO - PREENCHER]
**Ultima atualizacao:** [DATA - PREENCHER]

> Esta versao foi elaborada para operacao **exclusiva no Brasil**. Se voce distribuir o aplicativo em outros paises, use a versao apropriada (2-brasil-eua, 3-brasil-europa ou 4-brasil-eua-europa).

## 1. Identificacao do Controlador

Esta Politica descreve como Cristian Wesley Correia de Oliveira ("Desenvolvedor", "nos"), pessoa fisica, trata dados pessoais dos usuarios ("voce", "Usuario") dos aplicativos moveis por ele publicados na Google Play e, futuramente, na Apple App Store (cada um, "Aplicativo").

- **Controlador:** Cristian Wesley Correia de Oliveira (pessoa fisica, desenvolvedor autonomo)
- **Contato e canal de requisicoes de titular:** suportccapps@gmail.com
- **Pais de estabelecimento:** Brasil

**Estrutura de acesso.** Atualmente, o Desenvolvedor opera como profissional autonomo sem colaboradores. Caso venha a contratar colaboradores que necessitem acessar dados pessoais, aplicara acordo de confidencialidade e limitacao de acesso. Esta Politica sera atualizada para refletir qualquer alteracao.

## 2. Escopo

Aplica-se a todos os Aplicativos publicados pelo Desenvolvedor. Nao abrange servicos de terceiros (Google, Apple, Firebase, AdMob, RevenueCat), regidos por suas proprias politicas linkadas ao longo deste documento.

## 3. Definicoes

- **Dados pessoais:** informacao relacionada a pessoa natural identificada ou identificavel (LGPD art. 5o I).
- **Tratamento:** toda operacao com dados pessoais.
- **Titular:** voce, a quem os dados se referem.
- **Controlador:** o Desenvolvedor, que decide sobre o tratamento.
- **Operador / sub-processador:** terceiro que trata dados em nome do Controlador.

## 4. Dados Coletados e Onde Ficam

### 4.1 Dados armazenados EXCLUSIVAMENTE no seu dispositivo

Todo conteudo que voce cria, importa ou gera no Aplicativo e gravado localmente:

- Textos, notas, registros e configuracoes que voce inserir.
- Imagens, fotos ou arquivos que voce importar, capturar ou gerar.
- Preferencias e historico de uso do Aplicativo.

Esses dados ficam em banco SQLite e no sistema de arquivos do seu dispositivo. **O Desenvolvedor nao possui acesso a eles** e nao os transmite para servidores proprios (nao ha backend). Ao desinstalar o Aplicativo, esses dados locais sao apagados, salvo se voce tiver feito backup no dispositivo ou ativado o backup opcional no Google Drive (secao 4.7).

### 4.2 Telemetria de uso - Google Analytics for Firebase

O Aplicativo utiliza Google Analytics for Firebase para nos ajudar a entender como e usado e melhora-lo:

| Campo | Exemplo | Finalidade |
|---|---|---|
| App Instance ID | identificador aleatorio gerado pelo SDK | distinguir instalacoes |
| Eventos de uso | tela aberta, botao clicado, tempo de sessao | melhorar UX |
| Dispositivo | modelo, sistema operacional, versao do app, idioma | diagnostico tecnico |
| Localizacao aproximada | pais e cidade derivados do IP (nao GPS) | estatisticas agregadas |
| Firebase Installation ID | identificador para entrega de configuracoes | operacao do SDK |

**Nao coletamos** (salvo a secao 4.7, se voce ativar o backup no Google Drive): nome, e-mail, telefone, coordenadas GPS precisas, contatos, fotos, arquivos do dispositivo ou historico de navegacao fora do Aplicativo.

Retencao Firebase: 14 meses (padrao; pode ser reduzido para 2 meses mediante solicitacao).

- Politica do Google/Firebase: https://policies.google.com/privacy
- Como o Firebase trata dados: https://firebase.google.com/support/privacy

### 4.3 Publicidade - Google AdMob

O Aplicativo exibe anuncios servidos por **Google AdMob**, que podem ser **personalizados** com base em seus interesses inferidos. Dados coletados pelo AdMob:

- Android Advertising ID (AAID) - identificador redefinivel nas configuracoes do Android.
- IP truncado, pais e idioma.
- Modelo do dispositivo, sistema operacional, versao do app.
- Interacoes com anuncios (impressoes, cliques).
- Dados agregados de perfil publicitario mantidos pela Google.

**Como desativar anuncios personalizados:**
- Android: Configuracoes -> Google -> Anuncios -> **Excluir/Redefinir ID de publicidade** ou **Desativar personalizacao de anuncios**.
- Voce tambem pode assinar qualquer plano pago (mensal, anual ou vitalicio) para remover anuncios completamente.

Politica de privacidade do Google: https://policies.google.com/privacy
Como o Google usa dados quando voce usa apps de parceiros: https://policies.google.com/technologies/partner-sites

### 4.4 Gestao de assinaturas - RevenueCat

Para gerenciar compras e assinaturas, usamos **RevenueCat, Inc.** (San Francisco, EUA). Dados tratados:

- App User ID (identificador anonimo gerado pelo SDK).
- Pais, moeda, produto adquirido, status da assinatura.
- Data de compra, renovacao, cancelamento.
- Plataforma de origem (Google Play Billing / Apple StoreKit).

Nao enviamos seu e-mail, nome ou outros identificadores pessoais para o RevenueCat.

- Politica de privacidade RevenueCat: https://www.revenuecat.com/privacy
- Data Processing Addendum: https://www.revenuecat.com/dpa

### 4.5 Compras e pagamentos

Suas compras sao intermediadas por Google Play Billing (Android) ou Apple StoreKit (iOS futuro). O Desenvolvedor **nao tem acesso** a numero de cartao, dados bancarios ou outros dados financeiros - eles ficam com Google/Apple conforme politicas proprias das lojas.

### 4.6 Dados que NAO coletamos

- Conta propria do Desenvolvedor (nao ha cadastro nosso; o unico login existente e a conta Google **sua**, e so se voce ativar o backup da secao 4.7).
- Sincronizacao em servidores do Desenvolvedor (nao ha backend nosso).
- Dados de saude, biometria, geolocalizacao precisa, contatos, ligacoes ou mensagens.

### 4.7 Backup opcional no Google Drive (alguns Aplicativos)

Alguns Aplicativos oferecem backup na **sua** conta Google Drive (hoje: Orçamento Fácil e Recibo Pagamento Fácil; outros Aplicativos do Desenvolvedor podem passar a oferecer o mesmo recurso). E **opcional** e **desligado** ate voce conectar a conta Google dentro do Aplicativo.

**O que acontece se voce conectar:**

- O Aplicativo pede permissao Google Sign-In com escopo limitado (`drive.file`): so arquivos que o proprio Aplicativo criar, nao o restante do seu Drive.
- Uma copia do conteudo local (registros, textos, imagens/arquivos que o Aplicativo ja guarda no dispositivo) e enviada para uma pasta de backup na **sua** conta Google Drive.
- Se voce ligar o backup automatico, o Aplicativo pode enviar copias periodicas (na pratica, no maximo cerca de uma vez por dia, quando houver mudanca e, nos apps atuais, com plano premium ativo).
- O e-mail e o identificador da conta Google conectada ficam **so no seu dispositivo**, para mostrar qual conta esta vinculada.

**O que o Desenvolvedor NAO faz:**

- Nao recebe esses arquivos em servidor proprio.
- Nao le, nao indexa e nao usa o conteudo do backup.
- Nao tem acesso a sua senha Google.

**Quem controla o arquivo no Drive:** voce e o Google, conforme a politica da Google. Voce pode desconectar a conta no Aplicativo e/ou apagar a pasta/arquivos no Drive. Desconectar nao apaga automaticamente os arquivos ja enviados ao Drive.

Politica de privacidade do Google: https://policies.google.com/privacy
Termos do Google Drive: https://www.google.com/drive/terms-of-service/

## 5. Bases Legais (LGPD art. 7o)

| Finalidade | Base legal |
|---|---|
| Funcionamento do Aplicativo | Execucao de contrato (VI) |
| Analytics agregado | Legitimo interesse (IX) |
| Publicidade personalizada padrao | Legitimo interesse (IX) - usuario pode se opor via desativacao de personalizacao |
| Processamento de compra/assinatura | Execucao de contrato (VI) |
| Backup opcional no Google Drive | Consentimento (I) - voce conecta a conta Google; pode revogar desconectando |
| Melhoria e correcao de bugs | Legitimo interesse (IX) |
| Cumprimento de obrigacao legal (fisco, autoridades) | Obrigacao legal (II) |
| Exercicio de direitos em processo | Exercicio regular de direito (VI) |

## 6. Compartilhamento com Terceiros / Sub-processadores

Compartilhamos dados apenas com os sub-processadores listados. Nao vendemos, alugamos nem negociamos seus dados.

| Sub-processador | Finalidade | Localizacao | Politica |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetria | EUA + servidores globais | https://policies.google.com/privacy |
| Google LLC (AdMob) | Publicidade | EUA + servidores globais | https://policies.google.com/privacy |
| Google LLC (Play Billing) | Cobranca Android | Global | https://policies.google.com/privacy |
| Google LLC (Sign-In + Drive) - se voce ativar o backup | Armazenamento do backup na sua conta Drive | EUA + servidores globais | https://policies.google.com/privacy |
| Apple Inc. (StoreKit) - quando iOS estiver ativo | Cobranca iOS | Global | https://www.apple.com/legal/privacy |
| RevenueCat, Inc. | Gestao de assinaturas | EUA | https://www.revenuecat.com/privacy |

## 7. Transferencia Internacional de Dados

Ao usar servicos do Google, AdMob, RevenueCat e, se voce ativar, Google Drive, dados de telemetria, assinatura e/ou backup sao processados em infraestrutura global, incluindo Estados Unidos. A LGPD (art. 33, II) permite transferencia internacional com base em garantias contratuais oferecidas pelos operadores. As politicas de privacidade linkadas acima descrevem essas garantias.

Ao usar o Aplicativo, voce reconhece essa transferencia.

## 8. Retencao

- **Dados no seu dispositivo:** permanecem ate voce excluir ou desinstalar.
- **Dados de Analytics (Firebase):** 14 meses (padrao).
- **Dados de assinatura (RevenueCat + lojas):** enquanto durar entitlement ativo + 5 anos apos termino (obrigacao fiscal e comprovacao contratual - CC art. 205 e regulamentacoes fiscais).
- **Backup no Google Drive (se ativado):** os arquivos ficam na sua conta Drive ate voce apaga-los la. No dispositivo, e-mail/ID da conta Google conectada ficam ate voce desconectar ou desinstalar.
- **Requisicoes de titular:** 5 anos para demonstrar cumprimento.

## 9. Direitos do Titular (LGPD art. 18)

Voce pode exercer, gratuitamente, os seguintes direitos:

- Confirmacao da existencia de tratamento
- Acesso aos dados
- Correcao de dados incompletos, inexatos ou desatualizados
- Anonimizacao, bloqueio ou eliminacao de dados
- Portabilidade
- Informacao sobre entidades com as quais compartilhamos dados
- Revogacao de consentimento
- Oposicao a tratamento realizado com base em outra hipotese legal
- Peticionar perante a ANPD

**Como exercer:** envie e-mail para **suportccapps@gmail.com** com assunto "Requisicao de Titular LGPD".

**Prazo de resposta:** 15 dias corridos (LGPD art. 19).

**Verificacao de identidade:** para localizar seus dados de Analytics, informe o **App Instance ID** exibido na tela "Sobre" do Aplicativo. Sem essa informacao e tecnicamente impossivel identificar seus dados no Firebase (que nao guarda nome ou e-mail).

## 10. Menores de Idade (LGPD art. 14)

O Aplicativo **nao e direcionado a menores** e nao coleta dados de criancas (menores de 12 anos) ou adolescentes (menores de 18) sem consentimento parental verificavel. Se identificarmos coleta inadvertida, excluiremos os dados em ate 30 dias apos ciencia. Pais ou responsaveis podem solicitar exclusao via suportccapps@gmail.com.

## 11. Seguranca

Adotamos as medidas tecnicas disponiveis para desenvolvedor autonomo:

- Dados no dispositivo protegidos pelo sandbox de aplicativo do Android/iOS e pela criptografia de disco do sistema operacional (quando ativada).
- Comunicacao com Firebase, AdMob, RevenueCat e Google Drive API via HTTPS/TLS.
- Backup no Drive, quando ativado, usa escopo `drive.file` (somente arquivos criados pelo Aplicativo).
- Uso de sub-processadores auditados internacionalmente (Google e RevenueCat possuem certificacoes SOC 2, ISO 27001).

Nenhum sistema e 100% seguro. Em caso de incidente com risco relevante, notificaremos a ANPD e titulares afetados nos prazos legais (LGPD art. 48).

## 12. Cookies e Identificadores

O Aplicativo nao usa cookies web. Utiliza os seguintes identificadores moveis:

- **App Instance ID** (Firebase) - pseudonimizado, redefinido a cada reinstalacao.
- **Firebase Installation ID** - para entrega de configuracoes.
- **Android Advertising ID (AAID)** - redefinivel pelo usuario nas configuracoes do Android; usado por AdMob.
- **Original App User ID** (RevenueCat) - vinculado a sua assinatura.
- **E-mail / ID da conta Google** (apenas no dispositivo, e so se voce conectar o backup no Drive).

## 13. Alteracoes desta Politica

Podemos atualizar esta Politica. Alteracoes materiais serao comunicadas por banner in-app na proxima abertura, com destaque para os pontos modificados. A data de vigencia no topo indica a versao em vigor. O historico de versoes fica publicado junto com este documento, na pagina de historico do site legal.

## 14. Autoridade Supervisora

**Autoridade Nacional de Protecao de Dados (ANPD)** - https://www.gov.br/anpd

Voce tem direito de peticionar perante a ANPD caso entenda que seus direitos foram violados.

## 15. Contato

Para duvidas sobre esta Politica ou exercicio de direitos: **suportccapps@gmail.com**

## 16. Lei Aplicavel e Foro

Esta Politica e regida pelas leis do Brasil. Foro da comarca de Fortaleza/CE, com ressalva do direito do consumidor de escolher o foro do proprio domicilio (CDC art. 101, I).

---

*Aviso: este documento e um modelo e nao substitui aconselhamento juridico individualizado. Recomenda-se revisao por advogado(a) antes da publicacao, especialmente para casos de tratamento intensivo ou dados sensiveis.*
