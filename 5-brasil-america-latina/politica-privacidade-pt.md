# POLITICA DE PRIVACIDADE

**Versao:** 2.0
**Data de vigencia:** [DATA - PREENCHER]
**Ultima atualizacao:** [DATA - PREENCHER]

> Versao para operacao no **Brasil + America Latina e Central**. Cobre LGPD (Brasil), Ley 25.326 (Argentina), LFPDPPP e LGPDPPSO (Mexico), Ley 21.719 e Ley 19.628 (Chile), Ley 1581/2012 (Colombia), Ley 29.733 (Peru), Ley 18.331 (Uruguai), Ley 8.968 (Costa Rica), Ley 81 (Panama), LOPDP (Equador), Ley 172-13 (Rep. Dominicana), Ley 787 (Nicaragua), Decreto-Ley 149 (Cuba), Ley 6.534 (Paraguai), e paises sem legislacao especifica (Venezuela, Bolivia, Guatemala, Honduras, El Salvador) por analogia a principios de habeas data constitucional.
>
> Para conveniencia, este documento e apresentado em portugues (BR). Ha versao equivalente em espanhol em `politica-privacidade-es.md`. Em caso de conflito, para consumidores hispanoamericanos, prevalece a versao em espanhol; para consumidores brasileiros, a versao em portugues.

## 1. Identificacao do Controlador / Responsavel

- **Controlador / Responsable del tratamiento:** Cristian Wesley Correia de Oliveira (pessoa fisica, desenvolvedor autonomo)
- **Endereco postal:** [ENDERECO POSTAL - PREENCHER]
- **Contato e canal de requisicoes de titular:** suportccapps@gmail.com
- **Pais de estabelecimento:** Brasil

**Estrutura de acesso.** Atualmente, o Desenvolvedor opera como profissional autonomo sem colaboradores. Caso venha a contratar colaboradores que necessitem acessar dados pessoais, aplicara acordo de confidencialidade e limitacao de acesso. Esta Politica sera atualizada para refletir qualquer alteracao.

## 2. Escopo territorial

Aplica-se a usuarios dos Aplicativos residentes no Brasil e demais paises da America Latina e Central listados acima. Sujeita-se aos direitos irrenunciaveis previstos na lei de protecao de dados aplicavel a cada usuario.

## 3. Definicoes

- **Dados pessoais / Datos personales:** informacao relacionada a pessoa natural identificada ou identificavel.
- **Tratamento / Tratamiento:** qualquer operacao com dados pessoais.
- **Titular:** voce, a quem os dados se referem.
- **Controlador / Responsable:** o Desenvolvedor.
- **Sub-processador / Encargado del tratamiento:** terceiro que trata dados em nome do Controlador.

## 4. Dados Coletados

### 4.1 Dados armazenados EXCLUSIVAMENTE no seu dispositivo

Todo conteudo criado por voce (textos, notas, imagens, arquivos, configuracoes) fica em banco SQLite e sistema de arquivos locais. **O Desenvolvedor nao possui acesso**, nem transmite para servidores proprios (nao ha backend) ou terceiros. Ao desinstalar, esses dados sao apagados.

### 4.2 Telemetria - Google Analytics for Firebase

| Campo | Exemplo | Finalidade |
|---|---|---|
| App Instance ID | identificador aleatorio SDK | distinguir instalacoes |
| Eventos de uso | tela aberta, botao clicado, tempo de sessao | melhorar UX |
| Dispositivo | modelo, OS, versao do app, idioma | diagnostico tecnico |
| Localizacao aproximada | pais e cidade derivados do IP (nao GPS) | estatisticas agregadas |
| Firebase Installation ID | entrega de configuracoes | operacao SDK |

Retencao Firebase: 14 meses (padrao).

- Politica Google/Firebase: https://policies.google.com/privacy
- Firebase e dados: https://firebase.google.com/support/privacy

### 4.3 Publicidade - Google AdMob

O Aplicativo exibe anuncios servidos por Google AdMob, incluindo potencialmente anuncios personalizados baseados em interesses inferidos. Dados coletados:

- Android Advertising ID (AAID) - redefinivel nas configuracoes do Android
- IDFA (iOS) - somente com autorizacao via App Tracking Transparency
- IP truncado, pais, idioma
- Modelo do dispositivo, OS
- Interacoes com anuncios
- Perfil publicitario mantido pela Google

**Como desativar personalizacao:**
- Android: Configuracoes -> Google -> Anuncios -> Redefinir/Excluir ID de publicidade
- iOS: Ajustes -> Privacidade -> Rastreamento -> desativar
- Ou assinar plano pago para remover anuncios completamente

### 4.4 Gestao de assinaturas - RevenueCat

RevenueCat, Inc. (San Francisco, EUA) trata App User ID anonimo, pais, moeda, produto adquirido, status da assinatura, datas. Nao enviamos e-mail ou nome.

- https://www.revenuecat.com/privacy
- https://www.revenuecat.com/dpa

### 4.5 Compras e pagamentos

Google Play Billing (Android) ou Apple StoreKit (iOS). O Desenvolvedor **nao tem acesso** a dados financeiros.

### 4.6 Dados que NAO coletamos

Login, cadastro, sincronizacao em nuvem, saude, biometria, GPS preciso, contatos, ligacoes, mensagens.

## 5. Bases Legais / Bases de licitud

Bases variam conforme o pais. Para simplificar, o Desenvolvedor apoia o tratamento nas seguintes hipoteses, que sao compativeis com todas as legislacoes de LATAM cobertas:

| Finalidade | Base legal |
|---|---|
| Funcionamento do Aplicativo | Execucao de contrato / prestacao do servico solicitado pelo titular |
| Analytics agregado | Interesse legitimo / interes legitimo (com opcao de opt-out) |
| Publicidade personalizada padrao | Interesse legitimo / consentimento onde exigido |
| Processamento de compra/assinatura | Execucao de contrato |
| Melhoria e correcao de bugs | Interesse legitimo |
| Cumprimento de obrigacao legal (fisco, autoridades) | Obrigacao legal |
| Exercicio de direitos em processo | Exercicio regular de direito |

**Para paises que exigem consentimento previo expresso** (Colombia Ley 1581, Peru Ley 29.733, Mexico LFPDPPP, entre outros): o Desenvolvedor apresentara banner de aceite explicito na primeira abertura do Aplicativo antes de qualquer coleta de Analytics ou personalizacao de anuncios. Voce pode retirar o consentimento a qualquer momento em Configuracoes -> Preferencias de privacidade.

## 6. Compartilhamento com Terceiros / Sub-processadores

Compartilhamos dados apenas com os sub-processadores listados. Nao vendemos, alugamos ou negociamos dados.

| Sub-processador | Finalidade | Localizacao | Politica |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetria | EUA + global | https://policies.google.com/privacy |
| Google LLC (AdMob) | Publicidade | EUA + global | https://policies.google.com/privacy |
| Google LLC (Play Billing) | Cobranca Android | Global | https://policies.google.com/privacy |
| Apple Inc. (StoreKit) - quando iOS ativo | Cobranca iOS | Global | https://www.apple.com/legal/privacy |
| RevenueCat, Inc. | Gestao de assinaturas | EUA | https://www.revenuecat.com/privacy |

## 7. Transferencia Internacional de Dados

Seus dados de telemetria, publicidade e assinatura sao processados em infraestrutura global dos sub-processadores, incluindo Estados Unidos. Cada legislacao de LATAM permite transferencia internacional sob condicoes especificas:

- **Brasil (LGPD art. 33):** transferencia com base em garantias contratuais dos operadores.
- **Argentina (Ley 25.326 art. 12; Disp. 60-E/2016 AAIP):** transferencia para paises com nivel adequado ou com clausulas modelo.
- **Colombia (Ley 1581 art. 26 + Decreto 1377):** transferencia para paises com nivel adequado ou com autorizacao expressa do titular.
- **Mexico (LFPDPPP art. 36):** transferencia com informacao previa ao titular sobre finalidades e destinatarios.
- **Chile (Ley 21.719, entrada em vigor 1 dez 2026):** regime GDPR-like com clausulas contratuais tipo.
- **Peru (Ley 29.733 art. 15):** transferencia condicionada a nivel adequado no destino.
- **Uruguai (Ley 18.331 art. 23):** transferencia permitida (adequacao UE).
- **Demais paises:** transferencia com base em consentimento informado e garantias contratuais.

O Google e RevenueCat oferecem clausulas contratuais padrao e certificacoes internacionais (SOC 2, ISO 27001, EU-US Data Privacy Framework quando aplicavel).

Ao usar o Aplicativo, voce reconhece essa transferencia.

## 8. Retencao

- **Dados no seu dispositivo:** ate voce apagar/desinstalar.
- **Analytics (Firebase):** 14 meses.
- **Publicidade (Google):** conforme politica Google.
- **Assinaturas (RevenueCat + lojas):** enquanto entitlement ativo + 5 anos apos termino (obrigacao fiscal BR e similar em outros paises).
- **Requisicoes de titular:** 5 anos.

## 9. Direitos do Titular

Voce pode exercer, gratuitamente, os direitos previstos na legislacao aplicavel ao seu pais. Direitos comuns em toda a regiao (variantes do acronimo **ARCO** - Acesso, Retificacao, Cancelamento/Supressao, Oposicao):

- Acesso aos seus dados pessoais
- Retificacao de dados incorretos ou incompletos
- Cancelamento / eliminacao / supressao
- Oposicao ao tratamento
- Portabilidade (onde previsto - Brasil, Chile pos-2026, Colombia, Equador)
- Informacao sobre entidades com as quais compartilhamos
- Revogacao de consentimento
- Reclamacao a autoridade supervisora
- Habeas data (direito constitucional em diversos paises)

Prazos de resposta variam por pais - detalhes em `anexo-por-pais.md`. Prazo padrao adotado pelo Desenvolvedor: **maximo 15 dias corridos**, prorrogaveis quando a lei local permitir e a complexidade exigir.

**Como exercer:**

Envie e-mail para **suportccapps@gmail.com** com assunto "Requisicao de Titular - [seu pais]".

**Verificacao de identidade:** informe o **App Instance ID** exibido na tela "Sobre" do Aplicativo. Sem essa informacao e tecnicamente impossivel identificar seus dados no Firebase.

## 10. Menores de Idade

O Aplicativo **nao e direcionado a menores**. Nao coletamos dados de menores sem consentimento parental verificavel. Idades minimas de consentimento variam:

- Brasil (LGPD art. 14): <12 crianca, <18 adolescente com consentimento parental
- Argentina (proposta 2026): 16 anos
- Colombia (Ley 1581 art. 7): <18 com consentimento parental
- Mexico: consentimento parental para <18
- Chile (Ley 21.719): 14 anos para consentimento proprio
- Peru: consentimento parental para <14
- Uruguai: consentimento parental para <13
- Costa Rica: consentimento parental para <18
- Panama, Equador, Rep. Dominicana e demais: consentimento parental para <18

Se identificarmos coleta inadvertida, excluiremos em ate 30 dias apos ciencia. Pais/responsaveis podem solicitar exclusao via suportccapps@gmail.com.

## 11. Seguranca

- Sandbox de aplicativo e criptografia de disco do sistema operacional para dados locais.
- Comunicacao com Firebase, AdMob e RevenueCat via HTTPS/TLS.
- Sub-processadores com certificacoes internacionais (SOC 2, ISO 27001).

Nenhum sistema e 100% seguro. Em caso de incidente relevante, notificaremos as autoridades competentes de cada pais afetado nos prazos legais aplicaveis (ver `anexo-por-pais.md`).

## 12. Cookies e Identificadores

O Aplicativo nao usa cookies web. Usa identificadores moveis:
- App Instance ID (Firebase)
- Firebase Installation ID
- Android Advertising ID (AAID)
- IDFA (iOS com ATT)
- Original App User ID (RevenueCat)

## 13. Alteracoes desta Politica

Alteracoes materiais serao comunicadas por banner in-app na proxima abertura, com destaque para os pontos modificados. Para paises que exigem consentimento previo expresso, alteracoes materiais requerem reaceitacao. Historico completo em [URL DO HISTORICO].

## 14. Contato e Autoridades Supervisoras

**Contato principal:** suportccapps@gmail.com

**Autoridades supervisoras por pais** (detalhes completos em `anexo-por-pais.md`):

| Pais | Autoridade | Site |
|---|---|---|
| Brasil | ANPD | https://www.gov.br/anpd |
| Argentina | AAIP | https://www.argentina.gob.ar/aaip |
| Chile | Agencia de Proteccion de Datos Personales (a partir de 2026) | (site em constituicao) |
| Colombia | SIC | https://www.sic.gov.co |
| Mexico | INAI | https://home.inai.org.mx |
| Peru | ANPD Peru | https://www.gob.pe/anpd |
| Uruguai | URCDP | https://www.gub.uy/unidad-reguladora-control-datos-personales |
| Costa Rica | PRODHAB | https://www.prodhab.go.cr |
| Panama | ANTAI | https://www.antai.gob.pa |
| Equador | Superintendencia de Proteccion de Datos Personales | (site em constituicao) |
| Rep. Dominicana | INDOTEL / Consulta con MITIC | https://indotel.gob.do |
| Nicaragua | DIPRODAP (Ministerio de Hacienda) | https://www.mhcp.gob.ni |
| Cuba | Ministerio de Justicia | https://www.minjus.gob.cu |
| Paraguai | Ministerio de Justicia (protecao limitada) | https://www.ministeriodejusticia.gov.py |

Paises sem autoridade supervisora especifica: Venezuela, Bolivia, Guatemala, Honduras, El Salvador - encaminhar reclamacoes ao Ministerio Publico ou Defensoria do Consumidor local.

## 15. Lei Aplicavel e Foro

Esta Politica e regida pelas leis do Brasil, sem prejuizo dos direitos irrenunciaveis dos titulares em cada pais latino-americano.

**Foro:** comarca de Fortaleza, Estado do Ceara, Brasil. Consumidores em outros paises da regiao mantem direito ao foro do proprio domicilio conforme lei consumerista local (Argentina Ley 24.240, Chile Ley 19.496, Colombia Ley 1480, Mexico LFPC, Peru Codigo de Proteccion y Defensa del Consumidor, Uruguai Ley 17.250, Costa Rica Ley 7.472, Panama Ley 45, Equador Ley Organica de Defensa del Consumidor, etc.).

---

*Aviso: este documento e um modelo e nao substitui aconselhamento juridico individualizado. Para lancamento comercial em cada pais LATAM, recomenda-se revisao local especifica, especialmente em Colombia (registro RNBD), Mexico (aviso de privacidad especifico) e Chile (adequacao a Ley 21.719 a partir de dez/2026).*
