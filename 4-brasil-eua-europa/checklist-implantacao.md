# CHECKLIST DE IMPLANTACAO - GLOBAL (BR + EUA + UE + UK)

Versao completa. Consolida os itens das versoes 1, 2 e 3, ordenados para lancamento global. Tempo total estimado: 40-60 horas de trabalho + 4-8 semanas para amadurecer (verificacao endereco, contrato representante UE, revisoes juridicas em tres jurisdicoes).

**Ordem recomendada de rollout:**
1. Publicar apenas BR (versao 1) para estabilizar.
2. Adicionar EUA (versao 2) apos 2-4 semanas de operacao BR.
3. Adicionar UE (versao 3) apos representante UE contratado.
4. Chegar em versao 4 quando tudo estiver estavel.

Nao pule etapas. Cada regiao adiciona complexidade tecnica e juridica distinta.

## Fase 0 - Base

- [ ] Todos os itens da Fase 0 das versoes 1, 2 e 3.
- [ ] **Decidir estrutura tributaria**: pessoa fisica ou MEI/PJ. MEI (~R$ 90/mes) da CNPJ e permite deducoes; para receita significativa nos EUA/UE, considerar Simples Nacional ou Lucro Real depois de sair do MEI. Fale com contador.
- [ ] **W-8BEN** no Apple e no AdMob (tratado Brasil-EUA reduz retencao de 30% para 0-15%).
- [ ] **VAT UE**: Google/Apple recolhem automatico como marketplace. Confirme com RevenueCat que a integracao respeita isso.

## Fase 1 - Hospedagem

- [ ] URLs publicas estaveis (GitHub Pages, Netlify, Cloudflare, dominio proprio).
- [ ] 4 arquivos publicados: politica-pt, politica-en, termos-pt, termos-en.
- [ ] Considerar traducao para frances, alemao, espanhol se planejar marketing forte na UE.
- [ ] Link entre versoes em todas as paginas.
- [ ] Historico visivel (GitHub commits, changelog no rodape).

## Fase 2 - Firebase / Analytics

- [ ] Anonimizar IP ativado.
- [ ] Data Retention: 14 meses ou 2 meses.
- [ ] Google Signals: desativado.
- [ ] Consent Mode v2 implementado, integrado com UMP.
- [ ] Nenhum evento customizado com PII.

## Fase 3 - AdMob

- [ ] UMP implementado (Android + iOS).
- [ ] GDPR message configurada no AdMob Console.
- [ ] CCPA compliance ativa.
- [ ] Global Privacy Control (GPC) signal detection (opcional).
- [ ] Ad tech providers configurados.
- [ ] Blocking controls revisadas para conteudo apropriado por regiao.

## Fase 4 - RevenueCat

- [ ] App User ID anonimo.
- [ ] DPA firmado.
- [ ] Configuracao tributaria multi-regiao ativa.

## Fase 5 - Representantes

- [ ] **Representante UE contratado** (Prighter, EDPO, VeraSafe, Aphaia). Ver `representante-ue.md`.
- [ ] **Representante UK**: mesmo provedor geralmente cobre UE + UK. Confirmar.
- [ ] Endereco publicado na politica.
- [ ] Contrato de designacao guardado.

## Fase 6 - Play Console

- [ ] URL da politica.
- [ ] Data Safety completo.
- [ ] Distribuicao global habilitada.
- [ ] Content rating: publico adulto/geral.
- [ ] UMP verificado.

## Fase 7 - App Store Connect (quando iOS)

- [ ] Conta Apple Developer (USD 99/ano).
- [ ] W-8BEN.
- [ ] Privacy Policy URL + EULA URL.
- [ ] App Privacy Nutrition Label completo.
- [ ] ATT implementado.
- [ ] Testes TestFlight em multiplas regioes.

## Fase 8 - App (implementacao)

- [ ] Deteccao de regiao (Locale + IP).
- [ ] UMP (UE/UK).
- [ ] ATT (iOS).
- [ ] Toggle Do Not Sell or Share (California).
- [ ] Tela Sobre completa.
- [ ] Botao "Alterar preferencias de consentimento".
- [ ] Restaurar compras.
- [ ] Tela de compra multi-regiao.
- [ ] Banner de aceite regional.
- [ ] Banner de mudanca de politica com reaceitacao UE.
- [ ] Traducoes para os idiomas dos seus mercados.
- [ ] Suporte a GPC signal (opcional).

## Fase 9 - Revisao juridica (3 jurisdicoes)

- [ ] **Advogado(a) BR** - LGPD. R$ 500-1.500/hora, 2-4h.
- [ ] **Advogado(a) UE ou servico especializado** - GDPR + ePrivacy + Consumidor UE. EUR 200-500/hora ou iubenda/Termly.
- [ ] **Advogado(a) US ou servico especializado** - CCPA + arbitragem + COPPA. USD 300-800/hora ou Termly.

Total tipico: R$ 3.000 - R$ 8.000 (~USD 600-1.600) para revisao completa.

## Fase 10 - ROPA / Registros

- [ ] ROPA GDPR (art. 30) - ver `3-brasil-europa/checklist-implantacao.md`.
- [ ] Registro CCPA (24 meses de requisicoes).
- [ ] Registro LGPD (5 anos).
- [ ] Log de consentimentos UMP.

## Fase 11 - Response procedures

Ter procedimento escrito para responder:

| Regiao | Prazo | Template resposta |
|---|---|---|
| BR - LGPD | 15 dias | Preparar template |
| UE/UK - GDPR | 30 dias | Preparar template |
| California - CCPA | 45 dias | Preparar template |
| Outros US | 30-45 dias (varia) | Reutilizar CCPA |

## Fase 12 - Preparacao para violacao

- [ ] Template de notificacao pronto (72h para GDPR).
- [ ] Contato direto do representante UE.
- [ ] Backup plan para tirar app do ar rapidamente se necessario.

## Fase 13 - Monitoramento

- [ ] Filtros Gmail: LGPD, Titular, GDPR, DSAR, CCPA, Consumer, Do Not Sell, COPPA, Arbitration Opt-Out.
- [ ] SLA interno: responder em 48h (mesmo que prazo formal seja maior).
- [ ] Revisao anual: politica + ROPA + representantes + contratos com sub-processadores.
- [ ] Se numero de usuarios em uma regiao crescer >10x, revisar se e necessario upgrade de compliance (ex.: contratar DPO externo).

## Custo total estimado - Global

| Item | Custo unico | Recorrente |
|---|---|---|
| Endereco publico BR | R$ 0 | R$ 250-1.000/ano |
| Dominio proprio | R$ 0 | R$ 40/ano |
| GitHub Pages | Gratis | Gratis |
| Apple Developer Program | USD 99 | USD 99/ano |
| Representante UE + UK | EUR 0 | EUR 500-1.500/ano |
| Servico de compliance (Termly/iubenda) | EUR 0 | EUR 300-600/ano |
| Revisao juridica BR | R$ 800-2.000 | R$ 500/ano |
| Revisao juridica UE | EUR 800-2.500 | EUR 500/ano |
| Revisao juridica US | USD 800-2.500 | USD 500/ano |
| Contabilidade (multi-jurisdicao) | R$ 0 | R$ 100-300/mes |
| Tempo de dev inicial | 40-60h | 6-10h/trimestre |

**Total inicial:** aprox. R$ 15.000 - R$ 30.000 (USD 3.000 - 6.000)
**Custo anual recorrente:** aprox. R$ 8.000 - R$ 15.000

## Riscos e mitigacoes global

| Risco | Probabilidade | Impacto max | Mitigacao |
|---|---|---|---|
| Multa LGPD | Baixa | 2% receita, R$ 50 mi | Compliance ativo |
| Multa GDPR | Baixa a media | 4% receita global ou EUR 20 mi | UMP + representante + ROPA + resposta rapida |
| Multa CCPA | Baixa | USD 7.500 por violacao intencional | Toggle DNSMPI + revisao anual |
| Class action US | Baixa | Alta financeira | Arbitragem individual + waiver |
| Rejeicao Apple/Google por privacy | Media | Perda temporaria de app | Coerencia rigorosa policy vs Data Safety/Nutrition Label |
| Reclamacao COPPA (crianca detectada) | Muito baixa | USD 51.744 por crianca | Nao servir ads personalizados a crianças; content rating apropriado |

## Priorizacao e quando migrar entre versoes

- **Estou operando ha 6 meses no BR, tudo estavel, quero crescer:** migre para versao 2 (US). Menor complexidade adicional que UE.
- **Estou operando BR + US, tudo estavel, quero UE:** migre para versao 4 direto. Nao faz sentido pular para versao 3 (BR + UE) e depois adicionar US.
- **Quero UE primeiro (mercado especifico):** versao 3, depois migre para versao 4 quando adicionar US.
- **Nunca vou lancar em uma das jurisdicoes:** use a versao correspondente (1, 2 ou 3), mais simples de manter.

## Timeline realista

- Semana 0: comeca preparacao. Contrata endereco publico, trocar na Play Console.
- Semana 2: enderecos verificados. Publica versao 1 (BR).
- Semana 6: implementacao versao 2 (US) completa. Publica.
- Semana 8: contrata representante UE.
- Semana 12: implementacao versao 3 (UE) completa. Publica.
- Semana 14: consolida na versao 4 global.

**Nao pule etapas.** Lancar globalmente sem passar pela consolidacao regional aumenta risco de erros e retrabalho.
