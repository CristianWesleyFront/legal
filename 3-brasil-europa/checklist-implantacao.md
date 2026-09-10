# CHECKLIST DE IMPLANTACAO - BRASIL + EUROPA

Adicional a tudo da versao 1, esta versao adiciona GDPR + ePrivacy + UMP. Tempo total estimado: 20-30 horas de trabalho + 2-4 semanas de espera (representante UE, aprovacoes).

## Fase 0 - Antes de tudo

- [ ] Todos os itens da Fase 0 da versao 1.
- [ ] **Decidir sobre representante UE.** Ler `representante-ue.md`. Se >5.000 usuarios UE previstos ou lancamento comercial ativo: contratar antes de habilitar UE. Ver opcoes recomendadas (Prighter EUR 39/mes ou EDPO EUR 89/mes).
- [ ] Confirmar que voce nao trata dados sensiveis (saude, biometria, orientacao sexual, dados de menores em larga escala). Se tratar, GDPR art. 35 exige DPIA (Data Protection Impact Assessment) formal.
- [ ] Considerar tributacao UE: se vender assinaturas para UE, o Google/Apple recolhem VAT automaticamente por serem "marketplace" - voce nao precisa se preocupar com IOSS. Confirmar com RevenueCat.

## Fase 1 - Hospedagem publica

- [ ] Politica (PT + EN) e ToS (PT + EN) hospedados publicamente.
- [ ] Estrutura recomendada:
  ```
  seu-usuario.github.io/legal/
    pt/politica-privacidade
    pt/termos-de-uso
    en/privacy-policy
    en/terms-of-use
    eu/representative (info do representante UE)
  ```
- [ ] Link entre versoes visivel no topo.

## Fase 2 - Firebase / Analytics (mais rigoroso para UE)

- [ ] Anonimizar IP: **ativado**.
- [ ] Data Retention: 14 meses ou reduzir para 2 meses (mais conservador para UE).
- [ ] Google Signals: **desativado** (opcional).
- [ ] **Consent Mode v2**: implementar `setConsent()` para `ANALYTICS_STORAGE` e `AD_STORAGE` baseado em resposta do UMP.
- [ ] Chamar `FirebaseAnalytics.setAnalyticsCollectionEnabled(true)` **somente** apos consentimento UE via UMP.

## Fase 3 - AdMob (UE = obrigatorio UMP)

- [ ] **Google User Messaging Platform (UMP)** implementado no app (Android + iOS). Detalhes em `textos-in-app.md`, Secao 1.
- [ ] AdMob Console -> Privacy & messaging -> GDPR message configurado com URL da politica.
- [ ] IAB TCF 2.2 nao personalizado como fallback (se usuario recusar consentimento).
- [ ] Testar: instalar app com VPN UE, verificar que CMP aparece antes de qualquer request de anuncio.
- [ ] AdMob Console -> Blocking controls -> revisar categorias de anuncios (evitar sensivel para UE).
- [ ] EU consent policy do AdMob aceita.

## Fase 4 - RevenueCat

- [ ] App User ID anonimo (obrigatorio para UE).
- [ ] DPA assinado (obrigatorio GDPR art. 28).
- [ ] Nao habilitar tracking analytics de RevenueCat para UE sem consentimento (RevenueCat -> Project Settings -> Integrations).

## Fase 5 - Representante UE

- [ ] Contratar servico (Prighter, EDPO, VeraSafe, Aphaia, etc.).
- [ ] Receber endereco e e-mail oficial.
- [ ] Atualizar Politica de Privacidade (PT + EN), Secao 14, com dados do representante.
- [ ] Configurar redirecionamento: e-mails para o representante caem em uma caixa que triage para voce.

## Fase 6 - Play Console (Brasil + UE)

- [ ] URL da politica atualizada.
- [ ] Data Safety form:
  - Marcar coleta condicional para Analytics e Ads (com consentimento na UE)
  - Marcar mecanismo de exclusao (e-mail)
- [ ] Precos/Distribuicao -> incluir paises UE (todos os 27 + UK se quiser).
- [ ] Content rating -> preencher questionario garantindo nao classificar como infantil.
- [ ] Verificar que app nao esta marcado como "Made for Families" (se estava, remover).
- [ ] Configuracoes de anuncios -> confirmar "GDPR consent messaging" ativo via UMP.

## Fase 7 - App Store Connect (quando iOS)

- [ ] Conta Apple Developer (USD 99/ano).
- [ ] W-8BEN preenchido (retencao 30% -> 0% pelo tratado Brasil-EUA).
- [ ] Privacy Policy URL.
- [ ] EULA URL.
- [ ] App Privacy Nutrition Label (ver versao 2, Fase 6).
- [ ] App Tracking Transparency implementado.
- [ ] Testar em dispositivos iOS UE via TestFlight antes de submeter.

## Fase 8 - App (implementacao completa)

- [ ] Deteccao de regiao (Locale + IP) para roteamento de fluxos.
- [ ] UMP integrado (Android + iOS) - **CRITICO**.
- [ ] Consent Mode do Firebase integrado com UMP.
- [ ] Tela "Sobre" com App Instance ID + botao de requisicao + toggle de consentimento.
- [ ] Botao "Alterar preferencias de consentimento" na tela "Sobre" (chama UMP novamente).
- [ ] Fluxo de compra com checkbox de renuncia UE ao cooling-off de 14 dias.
- [ ] Botao "Restaurar compras".
- [ ] Banner de mudanca material da politica com reaceitacao explicita (UE).
- [ ] Textos em portugues e ingles (pelo menos - considerar adicionar frances, alemao, espanhol se lancar comercialmente forte na UE).

## Fase 9 - Revisao juridica

- [ ] Advogado(a) brasileiro(a) - LGPD (2-4h, R$ 500-1.500).
- [ ] Advogado(a) ou servico europeu - GDPR + ePrivacy + Consumidor UE. Custo tipico: EUR 200-500/hora, 3-5h. Alternativas: iubenda (EUR 27/mes), Termly (USD 30/mes), CookieYes.
- [ ] Revisao de compliance da Diretiva 2019/770/UE sobre conteudo digital (impacta como voce contrata assinaturas).

## Fase 10 - ROPA formal (GDPR art. 30)

Obrigatorio para todo controlador que oferece servico a UE, salvo empresas com <250 funcionarios que atendem excecoes cumulativas (nao aplicavel a voce por causa dos ads personalizados).

Modelo ROPA UE:

| Finalidade | Base legal GDPR | Categorias de dados | Categorias de titulares | Destinatarios | Transferencia UE-fora | Prazo apagamento | Medidas seguranca |
|---|---|---|---|---|---|---|---|
| Analytics agregado | Consent 6(1)(a) | App ID, evento, device | Usuarios do app | Google (Firebase) | EUA - DPF + SCCs | 14 meses | HTTPS, pseudonimizacao |
| Publicidade personalizada | Consent 6(1)(a) | AAID/IDFA, IP, device | Usuarios UE consentidos | Google (AdMob), ad tech providers | EUA - DPF + SCCs | Gerenciado por Google | HTTPS, opt-out disponivel |
| Publicidade contextual | LI 6(1)(f) | IP truncado, pais | Usuarios UE sem consent | Google (AdMob) | EUA - DPF + SCCs | N/A | HTTPS |
| Compra/assinatura | Contract 6(1)(b) | Transacao ID, produto, valor | Compradores | Google Play + RevenueCat | Global | 5 anos apos fim | HTTPS, tokens |

Salvar em Google Sheets ou Excel. Compartilhar com representante UE anualmente.

## Fase 11 - Preparacao para violacao de dados

Ter template pronto para notificacao em 72h. Ver `textos-in-app.md`, Secao 7. Guarde em Google Doc de acesso rapido.

## Fase 12 - Monitoramento continuo

- [ ] Prazo GDPR: 30 dias (prorrogavel por 60 mediante justificativa).
- [ ] Prazo LGPD: 15 dias.
- [ ] Monitor Gmail para "GDPR", "DSAR", "LGPD", "Titular", "Data Subject".
- [ ] Manter log de requisicoes por 5 anos.
- [ ] Revisao anual da politica + ROPA + representante UE.
- [ ] Se numero de usuarios UE crescer significativamente, considerar upgrade do representante para servico com DPO externo.

## Riscos e mitigacoes UE

| Risco | Probabilidade | Mitigacao |
|---|---|---|
| Multa GDPR (ate EUR 20 milhoes ou 4% receita global) | Baixa em <10k users | UMP + representante + ROPA + revisao anual |
| Rejeicao AdMob por falta de CMP | Certa se nao implementar UMP | Implementar UMP antes de habilitar UE |
| Reclamacao autoridade supervisora (autoridades UE fiscalizam apps) | Baixa | UMP + politica clara + resposta rapida a requisicoes |
| Rejeicao Apple/Google por privacy label inconsistente | Media | Revisar Data Safety e App Privacy meticulosamente |
| Class action UE (nao ha, mas ha acoes coletivas em alguns paises) | Baixa | Compliance total mitiga |

## Custo total estimado UE

| Item | Custo unico | Recorrente |
|---|---|---|
| Endereco publico BR | R$ 0 | R$ 250-1.000/ano |
| Dominio proprio | R$ 0 | R$ 40/ano |
| Apple Developer Program | USD 99 | USD 99/ano |
| Representante UE | EUR 0 | EUR 500-1.200/ano |
| Servico compliance (iubenda ou similar) | EUR 0 | EUR 300-600/ano |
| Revisao juridica BR | R$ 800-2.000 | R$ 500/ano |
| Revisao juridica UE | EUR 800-2.500 | EUR 500/ano |
| Tempo de dev inicial | 20-30h | 4-6h/trimestre |

## Quando migrar para versao 4

Migre para 4-brasil-eua-europa **antes** de habilitar distribuicao nos EUA. Assim mantem GDPR + adiciona CCPA/CPRA e arbitragem AAA.
