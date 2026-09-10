# CHECKLIST DE IMPLANTACAO - BRASIL SOMENTE

Passo a passo para colocar a nova politica em producao. Estimativa: 4-6 horas (Firebase, lojas, apps). Sem espera de Correios.

## Fase 0 - Antes de publicar

- [x] **E-mail de contato:** `suportccapps@gmail.com` em toda comunicacao (a grafia `suportccaps@gmail.com` esta aposentada).
- [x] **Endereco postal na politica:** nao usado na v1. Identificacao = nome + e-mail. Foro continua Fortaleza/CE.
- [ ] **Preencher data de vigencia** em `politica-privacidade.md` e `termos-de-uso.md` no dia da publicacao.
- [ ] **Restringir distribuicao da Play ao Brasil** enquanto esta versao estiver em vigor.

## Fase 1 - Hospedagem (GitHub Pages via Actions)

- [ ] Publicar este repositorio no GitHub (publico, para Pages gratis).
- [ ] O workflow `.github/workflows/pages.yml` gera o site a partir de `1-brasil-somente/` e publica so politica, termos e historico (checklist e textos in-app ficam fora do site).
- [ ] URLs esperadas (ajuste o nome do repo se for outro):
  - Politica: `https://cristianwesleyfront.github.io/legal/politica-privacidade`
  - Termos: `https://cristianwesleyfront.github.io/legal/termos-de-uso`
  - Historico: `https://cristianwesleyfront.github.io/legal/historico`
- [ ] Testar acesso publico em navegador anonimo.
- [ ] (Opcional) Dominio proprio (~R$ 40/ano em Registro.br).

## Fase 2 - Firebase / Analytics (15-30 min)

- [ ] Console Firebase -> Project Settings -> Integrations -> **Anonimizar IP** (Google Analytics data settings) - ativar.
- [ ] Data Retention: manter 14 meses (padrao) ou reduzir para 2 meses se quiser conservador.
- [ ] **Google Signals: desabilitar** (Admin -> Data Streams -> Google signals data collection).
- [ ] Verificar que nao ha eventos customizados enviando PII (nome, e-mail, telefone) - se enviar, remover.

## Fase 3 - AdMob (15-30 min)

- [ ] AdMob Console -> Privacy & messaging -> confirmar politica de EU consent apontando para a URL nova (mesmo que nao va servir UE ainda, deixa configurado).
- [ ] Confirmar tipo de anuncios servidos (personalizados vs nao personalizados) coerente com o texto da politica.
- [ ] AdMob -> App settings -> confirmar URL da Politica de Privacidade.

## Fase 4 - RevenueCat (10-15 min)

- [ ] Console RevenueCat -> Project settings -> confirmar nao esta enviando PII como App User ID (usar ID anonimo do SDK).
- [ ] Confirmar DPA assinado (RevenueCat Business plan em diante ja tem por padrao; free plan usa DPA online).

## Fase 5 - Play Console (30 min)

- [ ] Play Console -> App -> Politica -> **URL da politica de privacidade** = nova URL do GitHub Pages.
- [ ] Play Console -> App -> Politica -> **Seguranca de dados (Data Safety)** - preencher form coerente:
  - Coleta de dados: SIM
  - App Activity: Product interaction, In-app search history, Other user-generated content
  - App info and performance: Crash logs, Diagnostics
  - Device or other IDs
  - Purchase history
  - Marcar "Data is encrypted in transit"
  - Marcar "You can request that data be deleted" (aponta pro seu e-mail)
  - Apps COM backup Drive (Orcamento, Recibo, e os que ganharem o recurso): declarar Files and docs (e fotos/imagens se o backup incluir). Destino: Google Drive da conta do usuario. Coleta opcional, iniciada pelo usuario.
- [ ] Publicar nova versao do app com URLs atualizadas na tela "Sobre".

## Fase 6 - App (2-4 horas de dev)

- [ ] Adicionar tela "Sobre" no app com App Instance ID visivel e botao "Enviar requisicao por e-mail".
- [ ] Adicionar links da Politica e Termos in-app (Configuracoes -> Sobre -> ...).
- [ ] Banner de aceite na primeira abertura (texto no arquivo `textos-in-app.md`).
- [ ] Botao "Restaurar compras" na tela de assinatura.
- [ ] Tela de compra com todos os disclaimers de assinatura auto-renovavel + CDC art. 49.
- [ ] Testar fluxo em dispositivo real antes de publicar.

## Fase 7 - Comunicacao aos usuarios existentes (dia da publicacao)

- [ ] Deploy do app novo nas lojas.
- [ ] Banner in-app na primeira abertura do app atualizado avisando sobre a nova politica.
- [ ] (Opcional) Post no perfil de dev na Play Store informando a atualizacao.

## Fase 8 - Monitoramento continuo

- [ ] Configurar filtro no Gmail: e-mails para `suportccapps@gmail.com` com assunto contendo "LGPD" ou "Titular" -> marcar como importantes.
- [ ] Definir SLA interno: responder em ate 15 dias corridos (LGPD art. 19).
- [ ] Criar planilha simples de ROPA (Registro de Operacoes de Tratamento) - modelo abaixo.
- [ ] Guardar log de todas as requisicoes recebidas por 5 anos.

## ROPA simplificado (modelo)

Salve como planilha Excel/Google Sheets:

| Finalidade | Base legal LGPD | Dados tratados | Sub-processador | Local | Retencao | Medidas de seguranca |
|---|---|---|---|---|---|---|
| Analytics de uso | Legitimo interesse | App Instance ID, eventos, device | Google Firebase | EUA/Global | 14 meses | HTTPS, pseudonimizacao |
| Publicidade | Legitimo interesse | AAID, IP truncado, device | Google AdMob | EUA/Global | Gerenciado por Google | HTTPS, opt-out disponivel |
| Cobranca | Execucao de contrato | ID transacao, produto, valor | Google Play + RevenueCat | Global + EUA | 5 anos apos fim | HTTPS, tokens |

## Custo total estimado

| Item | Custo unico | Recorrente |
|---|---|---|
| GitHub Pages | Gratis | Gratis |
| Dominio proprio (opcional) | R$ 0 | R$ 40/ano |
| Tempo de dev (implantacao inicial) | 4-6 horas | Manutencao trimestral 1h |
| Revisao juridica (recomendada) | R$ 400-1.000 | Anual |

## Riscos residuais mesmo apos implantacao

- **Distribuicao global padrao da Play Store:** se voce nao restringir paises na Play Console, seu app fica disponivel para download em qualquer lugar do mundo por padrao. Ate voce ativar as versoes 2/3/4, considere restringir distribuicao apenas ao Brasil em Play Console -> Precos & Distribuicao -> Paises.
- **Endereco na ficha da Play:** se o app monetiza, a Play pode mostrar o endereco do perfil de pagamentos. Isso e da loja, nao desta politica. Caixa postal nao entra na v1.

## Quando migrar para outra versao

Migre para 2-brasil-eua, 3-brasil-europa ou 4-brasil-eua-europa **antes** de:
- Habilitar distribuicao do app fora do Brasil na Play Console
- Publicar na Apple App Store com escopo global
- Fazer marketing / ADS para publico estrangeiro

Nao basta atualizar a politica no dia do lancamento - as clausulas precisam estar publicas **antes** de coletar dados de usuarios daquela jurisdicao.
