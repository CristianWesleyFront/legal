# CHECKLIST DE IMPLANTACAO - BRASIL + EUA

Alem de tudo da versao BR-somente, esta versao adiciona conformidade com CCPA/CPRA (California) e COPPA. Tempo total estimado: 12-16 horas de trabalho, distribuido em 2-3 semanas.

## Fase 0 - Antes de tudo (mesma da versao 1)

Ver `1-brasil-somente/checklist-implantacao.md`, Fase 0.

**Adicional para US:**
- [ ] Confirmar que voce nao esta em lista de embargo do Departamento do Tesouro americano (OFAC SDN List) - obrigatorio para publicar na App Store US.
- [ ] Considerar tributacao: receita da App Store americana tem retencao de 30% na fonte salvo se voce preencher formulario W-8BEN no App Store Connect declarando tratado Brasil-EUA (evita retencao ou reduz). Fale com contador antes.

## Fase 1 - Hospedagem publica

Igual a versao 1, mas hospedar **as duas versoes** dos documentos (PT + EN). Sugestao:

```
seu-usuario.github.io/legal/
  pt/politica-privacidade
  pt/termos-de-uso
  en/privacy-policy
  en/terms-of-use
```

Adicione link entre versoes no topo de cada pagina ("English version" / "Versao em portugues").

## Fase 2 - Firebase / Analytics

- [ ] Ativar Anonimizar IP.
- [ ] Data Retention: 14 meses.
- [ ] Desabilitar Google Signals.
- [ ] **Novo:** implementar Consent Mode do Google para consentimento CCPA (`setConsent()` para USA_CA quando usuario ativar toggle "Do Not Sell or Share").
- [ ] Nao enviar PII em eventos customizados.

## Fase 3 - AdMob

- [ ] Confirmar tipo de anuncios (personalizados) coerente com politica.
- [ ] **Novo:** implementar CCPA compliance no AdMob SDK - quando usuario ativar "Do Not Sell or Share", enviar sinal via `MobileAds.getRequestConfiguration()` com privacy personalization state `DISABLED`.
- [ ] **Novo:** implementar Global Privacy Control (GPC) signal detection (opcional mas recomendado).
- [ ] Considerar publicar em regioes onde ainda nao publica: revise conteudo do anuncio para conformidade com politicas locais.

## Fase 4 - RevenueCat

- [ ] Confirmar App User ID anonimo (nao passar e-mail).
- [ ] DPA firmado (padrao no plano Business).
- [ ] Configurar impostos: RevenueCat suporta compliance tributaria automatica para US - habilitar em Settings.

## Fase 5 - Play Console (Brasil + EUA)

- [ ] Play Console -> Apps -> Politica -> URL da politica de privacidade (versao com toggle multi-idioma ou versao inglesa se app tiver apenas locale en-US).
- [ ] Data Safety form completo (mesma versao 1 + marcar disponivel para US).
- [ ] Precos/Distribuicao -> incluir Estados Unidos.
- [ ] Configuracoes de anuncio -> confirmar TCF 2.2 nao aplicavel (aplicavel a UE apenas); marcar CCPA compliance.
- [ ] Content rating - preencher questionario para nao classificar como "Directed at children" (importante para AdMob personalizado).

## Fase 6 - App Store Connect (quando iOS)

- [ ] Criar conta de desenvolvedor Apple (USD 99/ano, pessoa fisica) - se ainda nao tem.
- [ ] Preencher formulario W-8BEN em Agreements, Tax, and Banking.
- [ ] Privacy Policy URL: URL publica.
- [ ] EULA URL: URL dos termos (senao Apple usa EULA padrao).
- [ ] App Privacy Nutrition Label:
  - Identifiers: Device ID -> Third-Party Advertising, Analytics, Product Personalization
  - Purchases: Purchase History -> App Functionality
  - Usage Data: Product Interaction -> Analytics
  - Diagnostics: Crash Data, Performance Data -> App Functionality
  - Marcar "Data Used to Track You" = Yes para AAID/IDFA
- [ ] Habilitar App Tracking Transparency (ATT) - implementar prompt no primeiro launch antes de servir ads personalizados.
- [ ] Age Rating: 12+ ou 17+ conforme conteudo do app; nao marcar "Made for Kids".

## Fase 7 - App (implementacao)

- [ ] Deteccao de regiao (Locale + IP) para exibir avisos corretos.
- [ ] Tela "Sobre" com App Instance ID e botao de requisicao (multi-idioma).
- [ ] Toggle "Do Not Sell or Share My Personal Information" para usuarios California - integrado com AdMob e Firebase.
- [ ] Prompt de App Tracking Transparency (iOS) com pre-prompt explicativo.
- [ ] Banner de aceite com destaque para arbitragem (US).
- [ ] Botao "Restaurar compras" na tela de assinatura.
- [ ] Textos de disclosure de assinatura em ingles e portugues.
- [ ] Suporte a Global Privacy Control signal (opcional).

## Fase 8 - Comunicacao juridica

- [ ] Revisao por advogado(a) brasileiro(a) - obrigatorio (~R$ 500-1.500 por hora, 2-4h de revisao).
- [ ] **Revisao por advogado(a) americano(a)** - fortemente recomendado antes de lancar nos EUA. Custo tipico: USD 300-800/hora, 2-4 horas. Alternativas mais baratas:
  - Termly (privacy generator + review): USD 15-30/mes
  - iubenda: EUR 27/mes
  - LegalMonster: EUR 60-120/mes
- [ ] Verificar se seu apps tem funcionalidades sujeitas a leis especificas dos estados americanos:
  - Se coleta biometria -> BIPA (Illinois), Texas CUBI, Washington HB 1493, etc.
  - Se coleta dados de saude nao HIPAA -> Washington My Health My Data Act (2024)
  - Se coleta dados financeiros -> GLBA, PCI DSS
  - Nenhum destes deve aplicar para seus apps atuais (baseado no que voce descreveu), mas confirme.

## Fase 9 - Monitoramento continuo

- [ ] Prazo LGPD: 15 dias corridos.
- [ ] Prazo CCPA: 45 dias corridos (pode estender por mais 45 justificando).
- [ ] Monitor Gmail para "CCPA", "CPRA", "California Consumer Request", "LGPD", "Titular".
- [ ] Manter log de requisicoes (obrigatorio manter registros de requisicoes CCPA por 24 meses - Cal. Code Regs. tit. 11, sec. 7101).
- [ ] Revisar anualmente as clausulas e o Data Safety form.

## Riscos e mitigacoes

| Risco | Probabilidade | Mitigacao |
|---|---|---|
| Multa CCPA (ate USD 7.500 por violacao intencional) | Baixa em <10k users | Toggle "Do Not Sell" funcional + revisao anual |
| Rejeicao App Store por privacy label inconsistente | Media | Preencher label rigorosamente antes do submit |
| Class action nos EUA | Baixa | Clausula de arbitragem individual + waiver |
| Reclamacao COPPA (menores) | Baixa se conteudo nao infantil | Configuracoes AdMob nao TFCD + content rating adequado |
| Reclamacao Illinois BIPA (biometria) | Nula | Nao coletar biometria; se coletar futuramente, consentimento escrito |

## Custo total estimado

| Item | Custo unico | Recorrente |
|---|---|---|
| Endereco publico | R$ 0 | R$ 250-1.000/ano |
| Dominio proprio | R$ 0 | R$ 40/ano |
| GitHub Pages | Gratis | Gratis |
| Apple Developer Program | USD 99 | USD 99/ano |
| Revisao juridica BR | R$ 800-2.000 | R$ 500/ano |
| Revisao juridica US | USD 800-2.500 | USD 500/ano |
| Servico de compliance (Termly/iubenda) - alternativa | USD 200/ano | USD 200/ano |
| Tempo de dev inicial | 12-16h | 2-4h/trimestre |

## Quando migrar para versao 3 ou 4

Migre para 3-brasil-europa ou 4-brasil-eua-europa **antes** de habilitar distribuicao na UE. Nao basta atualizar politica no dia do lancamento - clausulas GDPR e UMP precisam estar operacionais antes.
