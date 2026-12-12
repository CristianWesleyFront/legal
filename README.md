# Politica de Privacidade e Termos de Uso - Multi-jurisdicao

Modelos completos para os apps de Cristian Wesley Correia de Oliveira (pessoa fisica, desenvolvedor autonomo, Fortaleza/CE), com cinco variantes de acordo com o escopo geografico de operacao, mais um anexo transversal para backend futuro.

---

## Como escolher a versao

| Versao | Quando usar |
|---|---|
| **[1-brasil-somente](./1-brasil-somente)** | Voce quer operar exclusivamente no Brasil. Restrinja distribuicao a BR na Play Console. Mais simples de manter. Cobre LGPD + CDC. |
| **[2-brasil-eua](./2-brasil-eua)** | Voce ja opera no BR e quer adicionar EUA (Play + App Store US). Cobre LGPD + CCPA/CPRA + COPPA + arbitragem AAA. |
| **[3-brasil-europa](./3-brasil-europa)** | Voce ja opera no BR e quer adicionar Uniao Europeia + Reino Unido. Cobre LGPD + GDPR + UK GDPR + ePrivacy + Bruxelas I bis. Requer contratacao de representante UE. |
| **[4-brasil-eua-europa](./4-brasil-eua-europa)** | Operacao global (BR + EUA + UE + UK). Cobre todas as juridicoes acima. Complexidade maxima. |
| **[5-brasil-america-latina](./5-brasil-america-latina)** | Voce quer expandir para America Latina e Central (Argentina, Chile, Uruguai, Colombia, Peru, Mexico, Equador, Costa Rica, Panama, Rep. Dominicana, Nicaragua, Cuba, Paraguai, Venezuela, Bolivia, Guatemala, Honduras, El Salvador). Cobre LGPD + Ley 25.326 (AR) + Ley 21.719 e 19.628 (CL) + Ley 1581 (CO) + LFPDPPP (MX) + Ley 29.733 (PE) + Ley 18.331 (UY) + Ley 8.968 (CR) + Ley 81 (PA) + LOPDP (EC) + Ley 172-13 (DO) + Ley 787 (NI) + habeas data por analogia. Politica em PT-BR e ES. |

**Anexo transversal:** [`appendix-backend-master.md`](./appendix-backend-master.md) - clausulas plug-and-play para ativar quando lancar backend (Cloudflare R2 + contas de usuario + compartilhamento entre usuarios). Aplicavel a qualquer uma das 5 versoes acima.

---

## Estrutura de cada pasta

Cada pasta contem:

- **politica-privacidade.md** ou versoes PT/EN/ES separadas
- **termos-de-uso.md** ou versoes PT/EN/ES separadas
- **textos-in-app.md** - textos prontos para as telas do app (banners, dialogos, prompts)
- **checklist-implantacao.md** - passo a passo tecnico e juridico
- **representante-ue.md** (versoes 3 e 4) - guia para contratar representante UE
- **anexo-por-pais.md** (versao 5) - autoridades, prazos, obrigacoes especificas de cada pais LATAM

---

## Site publico (v1)

A pasta `1-brasil-somente` e a unica publicada no GitHub Pages (workflow `.github/workflows/pages.yml`).

Paginas geradas: politica de privacidade, termos de uso e historico. Checklist e textos in-app **nao** entram no site.

URL prevista: `https://cristianwesleyfront.github.io/legal/`

No documento publico ficam nome completo do controlador (exigencia LGPD art. 9) e o e-mail `suportccapps@gmail.com`. Nao entram CPF, telefone nem endereco de rua.

Se o repositorio for publico, as pastas 2-5 continuam visiveis no GitHub como fonte — so nao entram no site.

---

## Nao pule etapas

Lancamento global sem estabilizar regionalmente aumenta risco de erros. Ordem recomendada:

1. Semana 0-2: use versao 1 (BR).
2. Semana 4-8: expanda para versao 2 (BR + US) **ou** versao 5 (BR + LATAM) conforme prioridade estrategica.
3. Semana 12-16: expanda para versao 3 ou 4 (adicionar UE ou global) ou consolide versao 5 abrangendo mais paises LATAM.
4. Backend: ative appendix-backend-master.md no dia em que backend for para producao com usuarios reais.

**Sobre versao 5 (LATAM):** publique inicialmente apenas Brasil, depois adicione Cone Sul (Argentina, Chile, Uruguai), em seguida Andinos (Colombia, Peru, Equador), depois Mexico e America Central. Avalie caso a caso Venezuela, Cuba, Bolivia, Guatemala, Honduras, El Salvador, Paraguai. Ver `5-brasil-america-latina/checklist-implantacao.md`.

---

## O que voce PRECISA fazer antes de publicar qualquer versao

1. **Endereco de rua na politica: nao obrigatorio na v1.** LGPD pede identificacao do controlador + contato (nome completo + e-mail). Conta pessoal na Play nao aceita PO Box; o endereco que a loja mostra, se houver IAP, vem do perfil de pagamentos — nao deste documento. Nao contratar caixa postal so por causa desta v1.
2. **Hospedar os documentos em URL publica estavel**. Nao use Google Docs (Apple rejeita, Google pode revogar). Este repo publica a v1 (Brasil) via GitHub Pages + Actions.
3. **E-mail de contato padronizado:** `suportccapps@gmail.com` (nao usar a grafia antiga `suportccaps@gmail.com`).
4. **Datas da v1 Brasil-somente:** Política/Termos **3.0** com vigência **11 de dezembro de 2026** (conta em nuvem / EstoqueFácil). Versão anterior publicada: 2.1 / Termos 1.1 em 9 de setembro de 2026. Pastas 2–5 ainda têm placeholder / não ativaram o anexo de backend.
5. **Publicar nova versao do app** com links atualizados na tela Sobre.
6. **Atualizar Data Safety form** da Play Store para coerencia com politica publicada.
7. **Revisao juridica** antes de lancar (BR, e advogado da regiao adicional para versoes 2, 3, 4, 5).

---

## Configuracoes tecnicas comuns a todas as versoes

- Firebase: anonimizar IP, retencao 14 meses, Google Signals desativado.
- AdMob: politica atualizada, EU consent messaging (para v3 e v4), banner proprio de consentimento previo expresso (para paises da v5 que exigem: CO, PE, MX, EC, CR, PA, DO, NI).
- RevenueCat: App User ID anonimo, DPA firmado.
- App: tela Sobre com App Instance ID, botao Restaurar Compras, banner de aceite localizado (PT-BR / ES / EN conforme locale e regiao).

---

## Sobre o "premium vitalicio"

Definido em todos os ToS como: "acesso enquanto o aplicativo estiver disponivel na loja onde comprado". Descontinuacao em ate 2 anos gera reembolso proporcional; apos 2 anos, sem direito adicional. Isso e juridicamente defensavel e evita interpretacao de "acesso perpetuo" que exporia voce.

Se voce descontinuar um app com vitalicios ativos apos ter backend rodando, mantenha o backend por pelo menos 24 meses apos a ultima venda vitalicio - ver detalhes em `appendix-backend-master.md`.

---

## Sub-processadores nomeados em todas as versoes

- Google (Firebase Analytics + AdMob + Play Billing)
- Apple (StoreKit) - quando iOS
- RevenueCat

**Quando ativar backend, adicionam-se:**
- Cloudflare (R2 storage + Workers)
- Firebase Authentication (recomendado como provider de auth)

Se voce adicionar novos sub-processadores (ex.: Sentry para crash reporting, Supabase, OpenAI para features de IA), atualize a Politica com pelo menos 30 dias de antecedencia antes de comecar a usar.

---

## O que fazer se receber uma requisicao de titular

1. Confirmar autenticidade (pedir App Instance ID ou e-mail da conta se tiver backend).
2. Verificar categoria da requisicao (acesso, exclusao, portabilidade, etc.).
3. Responder no prazo:
   - LGPD: 15 dias
   - GDPR: 30 dias (extensivel)
   - CCPA: 45 dias (extensivel)
   - LATAM: variavel por pais (5-20 dias) - detalhes em `5-brasil-america-latina/anexo-por-pais.md`. Regra pratica: 15 dias corridos e 5 dias uteis nos paises com prazo mais curto (Costa Rica, Uruguai, Nicaragua).
4. Excluir dados: no Firebase, Analytics -> Data deletion request. No RevenueCat, processo similar. Com backend ativo, executar endpoint de exclusao definido em `appendix-backend-master.md`.
5. Guardar log da requisicao por 5 anos.

---

## O que fazer se ocorrer violacao de dados

Template em `textos-in-app.md` de cada versao. Prazos:
- GDPR/UK GDPR: 72 horas para autoridade + comunicacao a titulares se alto risco
- LGPD: prazo razoavel a definir com ANPD (na pratica, 2 dias uteis)
- Leis estaduais US: "maior brevidade razoavel"
- LATAM: 72 horas em Uruguai, Panama, Equador; "sem demora indevida" nos demais - detalhes em `5-brasil-america-latina/anexo-por-pais.md`

---

## Aviso final

**Este material e um modelo de alta qualidade tecnica, mas nao substitui advogado(a).**

Para operacao no BR: revisao com advogado(a) de direito digital custa R$ 500-1.500 por 2-4 horas.

Para operacao internacional: revisao adicional na jurisdicao correspondente e fortemente recomendada. Alternativa mais barata: servicos como Termly (USD 15-30/mes), iubenda (EUR 27/mes), CookieYes gratuito, geram e mantem versoes atualizadas.

Custo de revisao juridica sempre e mais barato que multa ou processo. Considere isso como custo operacional obrigatorio.

---

## Historico de versoes deste conjunto de documentos

- **Versao 2.0** (agosto/2026): revisao completa da politica original, incluindo correcao de todas as declaracoes falsas identificadas na auditoria, adicao de bases legais LGPD/GDPR/CCPA, direitos do titular, sub-processadores (Firebase, AdMob, RevenueCat), transferencia internacional, retencao, menores tri-jurisdicional, criacao de ToS/EULA inexistente antes, disclosure de assinatura auto-renovavel, "premium vitalicio" com definicao juridica, direito de arrependimento CDC art. 49 e cooling-off UE, arbitragem AAA para EUA, foro Fortaleza/CE. Adicionado anexo master de backend futuro com Cloudflare R2 + contas de usuario + compartilhamento entre usuarios.
- **Versao 5.0 - LATAM** (agosto/2026): novo pacote cobrindo Brasil + America Latina e Central (Argentina, Chile, Uruguai, Colombia, Peru, Mexico, Equador, Costa Rica, Panama, Rep. Dominicana, Nicaragua, Cuba, Paraguai, Venezuela, Bolivia, Guatemala, Honduras, El Salvador). Politica e Termos bilingues (PT-BR + ES). Anexo por pais com autoridade supervisora, prazos de titular, prazos de notificacao de incidente, obrigacoes de registro (Colombia RNBD, Peru, Uruguai, Costa Rica, Nicaragua), aviso de privacidad Mexico, adequacao a Ley 21.719 Chile (vigencia dez/2026), e recomendacoes OFAC para Cuba/Venezuela.
