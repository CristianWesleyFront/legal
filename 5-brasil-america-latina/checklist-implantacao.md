# CHECKLIST DE IMPLANTACAO - LATAM (BR + America Latina e Central)

Versao para operacao no Brasil e demais paises da America Latina e Central. Tempo total estimado: **25-40 horas de trabalho** + 4-8 semanas para amadurecer (verificacao endereco, potencial registro RNBD na Colombia, revisao juridica local).

**Ordem recomendada de rollout:**
1. Publicar apenas BR (versao 1) para estabilizar 2-4 semanas.
2. Expandir para Cone Sul (Argentina, Chile, Uruguai) - regime mais leve.
3. Expandir para Andinos (Colombia, Peru, Equador) - consentimento previo expresso e registro em alguns.
4. Expandir para Mexico e Central (Costa Rica, Panama, Rep. Dominicana, Nicaragua).
5. Avaliar Venezuela, Bolivia, Guatemala, Honduras, El Salvador, Paraguai, Cuba caso a caso.

---

## Fase 0 - Base juridica e infraestrutura

- [ ] **Endereco publico**: substituir residencial por caixa postal Correios (R$ 250/ano) ou coworking (BeeOffice em Fortaleza R$ 89/mes) - obrigatorio para publicacao nas lojas.
- [ ] **URL publica estavel** para hospedar politica em PT-BR e ES:
  - Opcao gratuita: GitHub Pages `<seu-usuario>.github.io/legal/`
  - Opcao dominio proprio: Registro.br (R$ 40/ano) + hospedagem simples
- [ ] **URLs necessarias:**
  - `/privacy-pt.html`
  - `/privacy-es.html`
  - `/terms-pt.html`
  - `/terms-es.html`
  - `/annex-countries.html`
- [ ] **Padronizar e-mail:** confirmar `suportccapps@gmail.com` (nao `suportccaps@gmail.com`).
- [ ] **Preencher placeholders** em todos os arquivos: `[DATA DE PUBLICACAO]`, `[ENDERECO POSTAL]`, `[URL DO HISTORICO]`, `[X.Y.Z]`, `[VALOR]`.
- [ ] **Backup versionado** dos documentos (git) - manter historico de mudancas com data.
- [ ] **Decidir estrutura tributaria:** pessoa fisica, MEI (~R$ 90/mes, permite CNPJ), ou Simples Nacional se receita relevante. Falar com contador. Google Play e Apple ja tratam IVA/IGV locais.

---

## Fase 1 - Firebase Analytics

- [ ] Console Firebase: **anonimizar IP** (`google_analytics_config`)
- [ ] Retencao 14 meses (padrao) ou reduzir para 2 meses se preferir menos exposicao
- [ ] **Desativar Google Signals** (evita perfil publicitario cruzado)
- [ ] **Desativar sharing com Ads Personalization** exceto onde necessario
- [ ] Implementar chamada de `Analytics.setConsent()` no Android antes de qualquer evento:
  ```
  ANALYTICS_STORAGE: DENIED por padrao
  AD_STORAGE: DENIED por padrao
  AD_USER_DATA: DENIED por padrao
  AD_PERSONALIZATION: DENIED por padrao
  ```
- [ ] Apos consentimento do usuario, atualizar para `GRANTED` conforme escolha.
- [ ] Testar em emulador Android e dispositivo real que eventos nao chegam antes do consentimento.

---

## Fase 2 - AdMob

- [ ] Politica publicitaria atualizada com Google AdMob
- [ ] Implementar **consent messaging via UMP** (User Messaging Platform) para paises com consentimento previo expresso:
  - Sem UMP na sua conta AdMob, mesmo assim implementar banner proprio de consentimento
  - UMP e obrigatorio para EU/UK; para LATAM e recomendado mas nao imposto pela Google
  - Se implementar UMP, ele detecta regiao e faz a solicitacao correta automaticamente
- [ ] **Alternativa simplificada:** banner proprio LATAM (ver `textos-in-app.md` secao 3-5), integrando com AdMob via `setPersonalizedAdRequestEnabled()` conforme consentimento
- [ ] Se usuario recusar personalizacao, servir apenas anuncios contextuais (`non-personalized`)
- [ ] iOS: implementar ATT antes de solicitar IDFA a AdMob
- [ ] Testar em dispositivo real que anuncios contextuais sao servidos quando usuario recusa

---

## Fase 3 - RevenueCat

- [ ] Conta RevenueCat criada
- [ ] **DPA (Data Processing Agreement) firmado** - baixar em https://www.revenuecat.com/dpa
- [ ] Usar App User ID **anonimo** (nao usar e-mail nem CPF/RG)
- [ ] Configurar produtos: assinatura mensal, anual, vitalicio
- [ ] Testar sandbox: compra, restauracao, cancelamento, reembolso
- [ ] Configurar webhooks (opcional) apenas para eventos essenciais

---

## Fase 4 - Google Play Console

- [ ] **Data Safety form** preenchido coerente com politica publicada:
  - Firebase Analytics: coleta identificadores + atividade + local aproximado (nao compartilhado com terceiros)
  - AdMob: coleta identificadores + atividade (compartilhado com terceiros para publicidade)
  - RevenueCat: coleta identificadores de compra
  - Local (SQLite): dados criados pelo usuario permanecem no dispositivo
- [ ] Politica de Privacidade **em PT-BR** (URL publica) - Google Play detecta idioma da conta
- [ ] Para publicacao com listing em espanhol para paises LATAM: adicionar traducao no listing e URL da politica em ES
- [ ] **Selecionar paises de distribuicao** um a um:
  - Iniciar apenas Brasil
  - Adicionar em ondas conforme rollout planejado
  - Excluir Cuba e Venezuela na primeira onda (avaliar depois)
- [ ] Precos por pais - Google Play sugere baseado em paridade de poder de compra (recomendado)
- [ ] Impostos - Google Play recolhe IVA/IGV automaticamente na maioria dos paises LATAM
- [ ] Descricao curta e longa em PT-BR e ES no listing

---

## Fase 5 - App Store Connect (quando lancar iOS)

- [ ] **Privacy Nutrition Label** preenchido:
  - Identifiers: Firebase Installation ID, App Instance ID, AAID/IDFA, App User ID
  - Usage Data: Product Interaction
  - Diagnostics: Crash Data (se ativar Crashlytics)
- [ ] **App Tracking Transparency** implementada com prompt em PT-BR e ES
- [ ] Politica de Privacidade em URL publica (PT-BR e ES via metadata do app store multilocale)
- [ ] Listing localizado em espanhol para lojas LATAM

---

## Fase 6 - App - Codigo

- [ ] Tela "Sobre" / "Acerca de" com:
  - Nome do desenvolvedor
  - Versao do app
  - App Instance ID exibido e copiavel
  - Links para politica e termos (PT e ES conforme locale)
- [ ] Tela "Preferencias de privacidade":
  - Toggle Analytics
  - Toggle Anuncios personalizados
  - Botao Restaurar compras
  - Botao Solicitar exclusao de dados (envio automatico de e-mail estruturado com App Instance ID)
- [ ] **Deteccao de regiao** conforme algoritmo em `textos-in-app.md` secao 1
- [ ] **Banner inicial** conforme regiao detectada
- [ ] **Persistir consentimento** com timestamp e versao da politica aceita
- [ ] **Locale switch** entre PT-BR e ES conforme `Locale.getDefault().getLanguage()`
- [ ] Fallback para ES quando idioma nao for PT

---

## Fase 7 - Analise por pais

### 7.1 Brasil - imediato
- [ ] Consumir modelo BR-only ou versao 5 (LATAM cobre BR tambem)
- [ ] Testar fluxo completo end-to-end
- [ ] Publicar

### 7.2 Argentina - onda 1 pos-BR
- [ ] Verificar se receita anual > 5 salarios (nao aplicavel a apps individuais em geral)
- [ ] Adicionar Argentina na distribuicao Google Play
- [ ] Testar banner ES em dispositivo com locale AR

### 7.3 Chile - onda 1 pos-BR
- [ ] Adicionar Chile na distribuicao
- [ ] Monitorar entrada em vigor da Ley 21.719 (dez 2026 ou postergada)
- [ ] Preparar upgrade da politica para regime pos-21.719 antes da vigencia

### 7.4 Uruguai - onda 1 pos-BR
- [ ] Adicionar Uruguai na distribuicao
- [ ] Verificar se necessita registro na URCDP (para tratamento em escala relevante) - para desenvolvedor solo com telemetria via sub-encargados globais, provavelmente enquadra-se em isencao

### 7.5 Colombia - onda 2
- [ ] **Verificar RNBD (Registro Nacional de Bases de Datos):** se app tem >100.000 downloads na Colombia ou receita anual > topes SIC, avaliar registro obrigatorio via https://www.sic.gov.co/rnbd
- [ ] Custo do registro RNBD: gratuito, mas exige tempo administrativo
- [ ] Implementar banner de consentimento previo expresso em ES
- [ ] Testar cenario: sem consentimento, sem Analytics, sem anuncios personalizados

### 7.6 Peru - onda 2
- [ ] **Verificar Registro Nacional de Proteccion de Datos Personales** junto a ANPD Peru: se app tem operacao significativa, registrar via https://www.gob.pe/institucion/minjus
- [ ] Banner ES com consentimento previo expresso

### 7.7 Equador - onda 2
- [ ] Banner ES com consentimento previo expresso
- [ ] Monitorar operacao efetiva da Superintendencia de Proteccion de Datos Personales

### 7.8 Mexico - onda 3
- [ ] **Elaborar Aviso de Privacidad em 3 formatos:**
  - Integral (URL publica em ES)
  - Simplificado (link do integral, apresentado ao titular)
  - Corto (banner in-app antes de coleta imediata)
- [ ] Guidance INAI: https://home.inai.org.mx/?page_id=1633
- [ ] Banner ES com consentimento previo expresso
- [ ] Cadastro no PROFECO (Consumidor) - nao obrigatorio para desenvolvedor externo mas pode facilitar solucao de disputas

### 7.9 Costa Rica - onda 3
- [ ] **Verificar Registro de Bases de Datos junto a PRODHAB:** obrigatorio para responsaveis. Consultar em https://www.prodhab.go.cr
- [ ] Prazo de resposta a titular curto (5 dias uteis) - garantir monitoramento constante do e-mail

### 7.10 Panama - onda 3
- [ ] Adicionar Panama na distribuicao
- [ ] Banner ES com consentimento previo expresso

### 7.11 Rep. Dominicana, Nicaragua - onda 3
- [ ] Adicionar na distribuicao
- [ ] Nicaragua: verificar Registro Nacional de Ficheros junto a DIPRODAP
- [ ] Banner ES com consentimento previo expresso

### 7.12 Paises sem legislacao especifica - onda 4
- [ ] Bolivia, Guatemala, Honduras, El Salvador, Paraguai: aplicar politica com fallback restritivo (banner consentimento)
- [ ] Cuba: avaliar OFAC se voce for US person; considerar exclusao inicial
- [ ] Venezuela: avaliar OFAC + situacao operacional; considerar exclusao inicial

---

## Fase 8 - Revisao juridica

- [ ] **Brasil:** advogado especialista em direito digital revisa versao 5 em portugues (R$ 800-1.500)
- [ ] **Colombia:** advogado local revisa questao RNBD e consentimento (USD 200-500)
- [ ] **Mexico:** advogado local revisa aviso de privacidad nos 3 formatos (USD 200-500)
- [ ] **Argentina:** advogado local revisa clausulas de foro consumerista e Ley 25.326 (USD 200-500)
- [ ] Para outros paises: revisao inicial pode ser feita por advogado brasileiro com experiencia em LATAM, ou defer para pos-rollout se volume de operacoes for baixo
- [ ] **Alternativa low-cost:** iubenda (EUR 27/mes) ou Termly (USD 15-30/mes) geram politicas por pais e mantem atualizacao continua. Comparar custo com revisao juridica manual.

---

## Fase 9 - Monitoramento e resposta a titular

- [ ] Configurar filtro no e-mail suportccapps@gmail.com para categorizar assuntos:
  - "Requisicao de Titular" / "Solicitud de Titular"
  - "Direito de retratacao" / "Derecho de retracto"
  - "Incidente"
- [ ] Manter planilha ou repositorio git com log de requisicoes recebidas + prazo de resposta + acao tomada + comprovante
- [ ] Modelo de resposta padrao em PT e ES
- [ ] SLA interno: iniciar processamento em 24h, responder em 5-15 dias corridos conforme pais

### 9.1 Excluir dados no Firebase

Via Google Analytics -> Admin -> Property -> Data Deletion Requests. Informar o Firebase Installation ID ou App Instance ID.

### 9.2 Excluir dados no RevenueCat

Via dashboard -> Customer -> Actions -> Delete data. Ou via API DELETE endpoint. Nota: dados de compra permanecem em Google Play / Apple para fins fiscais.

### 9.3 Excluir dados no AdMob

Solicitacao via Google Ads privacy request form.

---

## Fase 10 - Resposta a incidente de seguranca

Fluxo padrao (24-72h):

1. **Descobrir e conter** - hora zero.
2. **Avaliar impacto** - quantos usuarios, quais paises, quais dados.
3. **Notificar autoridades** conforme prazo aplicavel:
   - Brasil ANPD: 2 dias uteis
   - Uruguai URCDP, Panama ANTAI, Equador Superintendencia: 72 horas
   - Colombia SIC, Mexico INAI, Argentina AAIP: sem demora indevida
   - Outros paises: seguir prazo unificado 72 horas
4. **Comunicar titulares** se envolver risco elevado - via banner in-app e/ou e-mail conforme cadastro
5. **Documentar** internamente (log de incidente, medidas, aprendizado)

Modelo de comunicacao em `textos-in-app.md` secao 14.

---

## Fase 11 - Manutencao continua

- [ ] Revisao anual da politica em janeiro
- [ ] Acompanhar entrada em vigor da Ley 21.719 (Chile) - dez 2026 (ou eventual adiamento)
- [ ] Acompanhar reforma argentina (Bill 3397-D-2026) - se aprovada, atualizar politica
- [ ] Acompanhar aprovacao de projetos em Paraguai, Guatemala, Honduras, El Salvador, Bolivia
- [ ] Monitorar novos sub-processadores se adicionar servicos (Sentry, Crashlytics, backend futuro) - aviso previo de 30 dias aos usuarios
- [ ] Republicar politica com nova versao a cada mudanca material

---

## Custos estimados totais LATAM

| Item | Custo | Recorrencia |
|---|---|---|
| Caixa postal Correios | R$ 250 | anual |
| Dominio proprio (opcional) | R$ 40 | anual |
| Hospedagem (GitHub Pages) | R$ 0 | - |
| Contador | R$ 200-800 | mensal (se relevante) |
| Revisao juridica BR | R$ 800-1.500 | one-time + revisao anual R$ 300-500 |
| Revisao juridica LATAM (por pais principal) | USD 200-500 | one-time por pais critico (CO, MX, AR) |
| Termly/iubenda (alternativa) | USD 15-30 ou EUR 27 | mensal |
| MEI (se aplicavel) | R$ 90 | mensal |

**Total inicial estimado:** R$ 3.000-8.000 + USD 600-1.500 (revisoes CO+MX+AR).
**Total anual apos:** R$ 1.500-3.000 (manutencao) + revisao juridica pontual quando houver mudanca legislativa.

---

## Riscos e mitigacao

| Risco | Probabilidade | Impacto | Mitigacao |
|---|---|---|---|
| Multa ANPD Brasil | Baixa (foco em grandes) | Ate 2% do faturamento, max R$ 50mi | Politica adequada, canal de titular claro |
| Multa SIC Colombia | Media se atingir escala | Ate 2.000 SMLMV | Consentimento previo expresso, RNBD se aplicavel |
| Multa INAI Mexico | Media | Ate 320.000 UMA | Aviso de privacidad completo |
| Reclamacao INDECOPI Peru | Baixa | Ate 100 UIT | Consentimento previo expresso |
| Sancao pos-Ley 21.719 Chile | Alta apos dez/2026 | Ate 20.000 UTM ou 4% receita | Atualizar politica antes da vigencia |
| Reclamacoes de reembolso | Media | Baixo se politica clara | Fluxo de retracto documentado, comunicacao clara |
| Desativacao de conta AdMob por violacao | Media se politica desalinhada | Alto (perda de receita) | Politica coerente com Data Safety |

---

## Referencia rapida - o que sempre exibir na loja e no app

**Nas lojas (Google Play + App Store):**
- Nome do desenvolvedor: Cristian Wesley Correia de Oliveira
- E-mail de suporte: suportccapps@gmail.com
- URL da politica: em PT e ES
- Endereco postal (nao residencial)
- Data Safety / Nutrition Label preenchidos

**No app:**
- Tela "Sobre" / "Acerca de" com todas as informacoes
- App Instance ID visivel e copiavel
- Botao "Restaurar compras"
- Botao "Preferencias de privacidade"
- Botao "Solicitar exclusao de dados"
- Banner inicial com consentimento apropriado por regiao
- Links para politica e termos no idioma do usuario

Isso e o minimo. Se voce fizer isso bem, esta 90% do caminho ate compliance efetiva.
