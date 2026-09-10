# POLITICA DE PRIVACIDADE

**Versao:** 2.0
**Data de vigencia:** [DATA - PREENCHER]
**Ultima atualizacao:** [DATA - PREENCHER]

> Versao para operacao no **Brasil + Estados Unidos**. Cobre LGPD, CCPA/CPRA e COPPA.

## 1. Identificacao do Controlador

Esta Politica descreve como Cristian Wesley Correia de Oliveira ("Desenvolvedor", "nos"), pessoa fisica, trata dados pessoais dos usuarios ("voce", "Usuario") dos aplicativos moveis publicados na Google Play e, futuramente, Apple App Store (cada um, "Aplicativo").

- **Controlador:** Cristian Wesley Correia de Oliveira (pessoa fisica, desenvolvedor autonomo)
- **Endereco postal:** [ENDERECO POSTAL - PREENCHER]
- **Contato e canal de requisicoes de titular:** suportccapps@gmail.com
- **Pais de estabelecimento:** Brasil

**Estrutura de acesso.** Atualmente, o Desenvolvedor opera como profissional autonomo sem colaboradores. Caso venha a contratar colaboradores que necessitem acessar dados pessoais, aplicara acordo de confidencialidade e limitacao de acesso. Esta Politica sera atualizada para refletir qualquer alteracao.

## 2. Escopo

Aplica-se a todos os Aplicativos publicados pelo Desenvolvedor. Nao abrange servicos de terceiros (Google, Apple, Firebase, AdMob, RevenueCat), regidos por suas proprias politicas.

## 3. Definicoes

- **Dados pessoais / Personal Information:** informacao relacionada a pessoa natural identificada ou identificavel (LGPD art. 5o I; CCPA sec. 1798.140(v)).
- **Tratamento / Processing:** toda operacao com dados pessoais.
- **Titular / Consumer:** voce, a quem os dados se referem.
- **Sub-processador:** terceiro que trata dados em nome do Controlador.

## 4. Dados Coletados

### 4.1 Dados armazenados EXCLUSIVAMENTE no seu dispositivo

Todo conteudo que voce cria no Aplicativo (textos, notas, imagens, arquivos, configuracoes) fica em SQLite e no sistema de arquivos local. **O Desenvolvedor nao possui acesso**, nao transmite para servidores proprios (nao ha backend) nem terceiros. Ao desinstalar, esses dados sao apagados.

### 4.2 Telemetria - Google Analytics for Firebase

| Campo | Exemplo | Finalidade |
|---|---|---|
| App Instance ID | identificador aleatorio SDK | distinguir instalacoes |
| Eventos de uso | tela aberta, botao clicado, tempo de sessao | melhorar UX |
| Dispositivo | modelo, OS, versao do app, idioma | diagnostico tecnico |
| Localizacao aproximada | pais e cidade por IP (nao GPS) | estatisticas agregadas |
| Firebase Installation ID | entrega de configuracoes | operacao do SDK |

Nao coletamos: nome, e-mail, telefone, GPS preciso, contatos, fotos, arquivos, historico de navegacao externa.

Retencao Firebase: 14 meses (padrao).

### 4.3 Publicidade - Google AdMob (anuncios personalizados)

Dados coletados por AdMob:
- Android Advertising ID (AAID) - redefinivel nas configuracoes do Android
- IDFA (iOS) - somente se voce autorizar via prompt do App Tracking Transparency
- IP truncado, pais, idioma
- Modelo do dispositivo, OS, versao do app
- Interacoes com anuncios (impressoes, cliques)
- Perfil publicitario mantido pela Google

**Como desativar:**
- Android: Configuracoes -> Google -> Anuncios -> Redefinir/Excluir ID de publicidade
- iOS: Ajustes -> Privacidade -> Rastreamento -> desativar para o app
- Ou assinar plano pago para remover anuncios completamente

### 4.4 Gestao de assinaturas - RevenueCat

RevenueCat, Inc. (San Francisco, EUA) trata App User ID anonimo, pais, moeda, produto, status da assinatura, data de compra/renovacao/cancelamento, plataforma. Nao enviamos e-mail ou nome.

- https://www.revenuecat.com/privacy
- https://www.revenuecat.com/dpa

### 4.5 Compras e pagamentos

Google Play Billing (Android) ou Apple StoreKit (iOS) intermediam a cobranca. O Desenvolvedor nao acessa dados de cartao ou bancarios.

### 4.6 Dados que NAO coletamos

Login, conta, cadastro pessoal, sync em nuvem, saude, biometria, GPS preciso, contatos, ligacoes, mensagens.

## 5. Bases Legais / Legal Bases

| Finalidade | Base LGPD (art. 7o) | Base CCPA (sec. 1798.100) |
|---|---|---|
| Funcionamento do Aplicativo | Execucao de contrato (VI) | Necessary for business purpose |
| Analytics agregado | Legitimo interesse (IX) | Business purpose |
| Publicidade personalizada | Legitimo interesse (IX) | Sharing / commercial purpose (consumidor pode fazer opt-out) |
| Processamento de compra/assinatura | Execucao de contrato (VI) | Necessary for business purpose |
| Obrigacao legal | Obrigacao legal (II) | Legal obligation |

## 6. Compartilhamento com Terceiros / Sub-processadores

| Sub-processador | Finalidade | Localizacao | Politica |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetria | EUA + global | https://policies.google.com/privacy |
| Google LLC (AdMob) | Publicidade | EUA + global | https://policies.google.com/privacy |
| Google LLC (Play Billing) | Cobranca Android | Global | https://policies.google.com/privacy |
| Apple Inc. (StoreKit) | Cobranca iOS | Global | https://www.apple.com/legal/privacy |
| RevenueCat, Inc. | Gestao de assinaturas | EUA | https://www.revenuecat.com/privacy |

**Nao vendemos** seus dados pessoais no sentido tradicional. Sob a CCPA/CPRA, o compartilhamento com AdMob para publicidade personalizada pode ser classificado como "sharing for cross-context behavioral advertising". Voce pode fazer opt-out (ver Secao 9).

## 7. Transferencia Internacional de Dados

- **Do Brasil:** garantias contratuais dos operadores (LGPD art. 33, II).
- **Dos EUA:** nao aplicavel - dados originados nos EUA sao tratados por sub-processadores em jurisdicao americana.

## 8. Retencao

- Dados no dispositivo: ate voce excluir/desinstalar.
- Analytics: 14 meses (Firebase padrao).
- Assinaturas: enquanto durar entitlement + 5 anos apos termino (obrigacao fiscal).
- Requisicoes de titular: 5 anos.

## 9. Direitos do Titular / Consumer Rights

### 9.1 Sob a LGPD (art. 18) - usuarios no Brasil

Confirmacao, acesso, correcao, anonimizacao/bloqueio/eliminacao, portabilidade, informacao sobre compartilhamento, revogacao de consentimento, oposicao, peticao a ANPD.

**Prazo:** 15 dias corridos.

### 9.2 Sob a CCPA/CPRA - residentes na California

- **Right to Know:** solicitar as categorias e especificos itens de dados pessoais coletados sobre voce nos ultimos 12 meses.
- **Right to Delete:** solicitar exclusao de dados pessoais.
- **Right to Correct:** solicitar correcao de dados imprecisos.
- **Right to Opt-Out of Sale/Sharing:** optar por nao ter seus dados compartilhados para publicidade personalizada cross-context. Voce pode exercer via toggle in-app "Do Not Sell or Share My Personal Information" ou desativando personalizacao de anuncios nas configuracoes do sistema.
- **Right to Limit Use of Sensitive Personal Information:** nao coletamos dados sensiveis, portanto nao aplicavel na pratica.
- **Right to Non-Discrimination:** o Desenvolvedor nao pode discriminar (recusar servico, cobrar precos diferentes, oferecer qualidade inferior) por voce exercer seus direitos.

**Prazo:** 45 dias, prorrogaveis por mais 45.

### 9.3 Como exercer qualquer direito

Envie e-mail para **suportccapps@gmail.com** com assunto:
- Brasil: "Requisicao de Titular LGPD"
- California: "CCPA / CPRA Consumer Request"

Verificacao de identidade: informe o App Instance ID exibido na tela "Sobre" do Aplicativo.

**Agentes autorizados:** consumidores da California podem designar agente autorizado por escrito para fazer a requisicao em seu nome (Cal. Civ. Code sec. 1798.135(c)).

## 10. Menores de Idade

- **Brasil (LGPD art. 14):** nao coletamos dados de criancas (<12) nem adolescentes (<18) sem consentimento parental verificavel.
- **EUA (COPPA - Children's Online Privacy Protection Act):** o Aplicativo nao e direcionado a criancas menores de 13 anos e nao coleta conscientemente dados pessoais delas. Pais/responsaveis que suspeitarem de coleta inadvertida devem contatar suportccapps@gmail.com para exclusao em ate 30 dias.

## 11. Seguranca

- Dados no dispositivo protegidos pelo sandbox de aplicativo e criptografia de disco do OS.
- Comunicacao com Firebase, AdMob e RevenueCat via HTTPS/TLS.
- Sub-processadores auditados internacionalmente (SOC 2, ISO 27001).

Nenhum sistema e 100% seguro. Em caso de incidente relevante, notificaremos autoridades e titulares nos prazos legais (LGPD art. 48; leis estaduais americanas de notificacao de violacao, incluindo Cal. Civ. Code sec. 1798.82).

## 12. Cookies e Identificadores

- App Instance ID (Firebase) - pseudonimizado
- Firebase Installation ID
- Android Advertising ID (AAID)
- IDFA (iOS - somente com ATT autorizado)
- Original App User ID (RevenueCat)

## 13. Alteracoes desta Politica

Alteracoes materiais serao comunicadas por banner in-app na proxima abertura, com destaque para os pontos modificados. Data de vigencia no topo indica a versao vigente. Historico em [URL DO HISTORICO].

## 14. Contato e Autoridades Supervisoras

- **Contato:** suportccapps@gmail.com
- **Brasil:** ANPD - https://www.gov.br/anpd
- **California:** CPPA - https://cppa.ca.gov | Attorney General - https://oag.ca.gov/privacy/ccpa

## 15. Notice at Collection (California)

Nos termos da CCPA/CPRA, no momento da coleta informamos que:

- **Categorias de PI coletadas:** identificadores (App Instance ID, AAID/IDFA), atividade no Internet/aplicativo (eventos de uso), inferencias comerciais (perfil publicitario mantido pelo Google), informacoes comerciais (produto adquirido).
- **Finalidades:** operacao do Aplicativo, analytics, publicidade personalizada (com opt-out disponivel), gestao de assinatura.
- **Sale/Sharing:** compartilhamos identificadores com Google AdMob para publicidade personalizada (interpretado como "sharing" sob CPRA). Voce pode fazer opt-out.
- **Retencao:** conforme Secao 8.
- Link para esta politica completa fornecido nas telas de aceite e configuracoes do Aplicativo.

## 16. Lei Aplicavel

Regida pelas leis do Brasil. Para consumidores nos EUA, aplicam-se tambem as leis federais e estaduais americanas relevantes (CCPA/CPRA, COPPA, leis de protecao ao consumidor estaduais), sem prejuizo dos direitos irrenunciaveis.

**Foro:** comarca de Fortaleza/CE. Para disputas de consumidores nos EUA, ver clausula de arbitragem nos Termos de Uso.

---

*Aviso: este documento e um modelo e nao substitui aconselhamento juridico individualizado, especialmente para operacao nos EUA.*
