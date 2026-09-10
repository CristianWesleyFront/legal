# ANEXO POR PAIS - AMERICA LATINA E CENTRAL

Este anexo consolida particularidades juridicas de cada pais LATAM coberto pelo pacote versao 5. Referencie a partir da Politica de Privacidade e Termos de Uso quando o usuario buscar informacao especifica ao seu pais.

**Ultima atualizacao:** agosto/2026. Legislacao dinamica - reveja anualmente.

**Modelo de coluna:**
- Autoridade: orgao supervisor de protecao de dados
- Consentimento: se lei exige aceite previo expresso (opt-in) ou permite opt-out
- Prazo titular: prazo maximo para responder requisicoes de acesso/exclusao/correcao
- Prazo incidente: prazo para notificar violacao
- Idade minima: idade abaixo da qual exige consentimento parental
- Foro consumidor: onde o consumidor pode processar
- Registro: se ha registro obrigatorio de banco de dados
- Idioma da politica: idioma obrigatorio ou preferivel

---

## 1. BRASIL

- **Lei principal:** LGPD (Lei 13.709/2018) + CDC (Lei 8.078/90)
- **Autoridade:** ANPD - Autoridade Nacional de Protecao de Dados - https://www.gov.br/anpd
- **Consentimento:** varias bases legais (art. 7); nao exige opt-in universal, mas menores <12 sim
- **Prazo titular:** 15 dias corridos (LGPD art. 19)
- **Prazo incidente:** prazo razoavel a definir; na pratica 2 dias uteis conforme guidance ANPD
- **Idade minima:** <12 crianca (consentimento parental sempre); <18 adolescente com salvaguardas
- **Foro consumidor:** CDC art. 101, I - domicilio do consumidor
- **Registro:** nao ha registro obrigatorio de banco de dados
- **Idioma:** portugues obrigatorio
- **Obs.:** ROPA obrigatorio para operadores que tratem dados em grande escala (art. 37). DPO nao obrigatorio para desenvolvedor autonomo pequeno porte, mas recomendavel canal formal (suportccapps@gmail.com serve).

---

## 2. ARGENTINA

- **Lei principal:** Ley 25.326 (Ley de Proteccion de Datos Personales) + Ley 24.240 (Defensa del Consumidor) + Codigo Civil y Comercial arts. 52-53
- **Reforma em tramitacao:** Bill 3397-D-2026 introduzido em jul/2026, ainda em fase inicial. Nao esta em vigor.
- **Autoridade:** AAIP - Agencia de Acceso a la Informacion Publica - https://www.argentina.gob.ar/aaip
- **Consentimento:** exige consentimento previo expresso (art. 5), com excecoes limitadas
- **Prazo titular:** 10 dias corridos (art. 14)
- **Prazo incidente:** notificacao a AAIP sem demora indevida
- **Idade minima:** menor de 18 com consentimento parental (art. 4). Bill 2026 propoe idade minima de 16 anos, mas ainda nao aprovado.
- **Foro consumidor:** Ley 24.240 - domicilio del consumidor; jurisdicao no lugar de celebracao ou execucao do contrato
- **Registro:** existe Registro Nacional de Bases de Datos junto a AAIP. Para app com apenas telemetria/publicidade via Firebase+AdMob (sub-encargados), o desenvolvedor pode se enquadrar em regime simplificado ou isento; verificar com advogado local se lancamento comercial significativo.
- **Idioma:** espanhol obrigatorio para consumidores
- **Obs.:** Argentina reconhecida como "adequada" pela UE - facilita transferencia com paises europeus.

---

## 3. CHILE

- **Lei principal:** Ley 19.628 (vigente) + **Ley 21.719** (entrada em vigor em 1o dez 2026, possivel adiamento em avaliacao pelo governo em ago/2026) + Ley 19.496 (Consumidor)
- **Autoridade:** ate 2026: Consejo para la Transparencia (indireto). A partir da vigencia da 21.719: Agencia de Proteccion de Datos Personales (em constituicao)
- **Consentimento:** ate 2026 - regime laxo (Ley 19.628 nao exige consentimento explicito para dados publicos). Pos-21.719: consentimento explicito para dados sensiveis; base de tratamiento amplo (interesse legitimo aceito)
- **Prazo titular:** ate 2026 - 2 dias uteis para responder solicitacao (Ley 19.628 art. 12). Pos-21.719: 30 dias corridos.
- **Prazo incidente:** notificacao a autoridade pos-21.719 - sem demora indevida
- **Idade minima:** 14 anos para consentimento proprio (Ley 21.719)
- **Foro consumidor:** Ley 19.496 art. 50 - domicilio do consumidor
- **Registro:** nao ha registro geral obrigatorio
- **Idioma:** espanhol obrigatorio
- **Obs.:** Sancoes pos-2026 podem chegar a 20.000 UTM ou 4% do faturamento anual chileno para reincidencias. Prepare-se com antecedencia.

---

## 4. COLOMBIA

- **Lei principal:** Ley 1581 de 2012 + Decreto 1377 de 2013 + Ley 1480 (Estatuto do Consumidor)
- **Autoridade:** SIC - Superintendencia de Industria y Comercio (Delegatura para la Proteccion de Datos Personales) - https://www.sic.gov.co
- **Consentimento:** **PREVIO EXPRESSO OBRIGATORIO** (art. 9). Sem consentimento, so bases muito restritas (obrigacao legal, historia clinica, etc.).
- **Prazo titular:** 15 dias uteis para responder consultas; 15 dias uteis para reclamos (podendo prorrogar por mais 8 dias uteis)
- **Prazo incidente:** notificacao a SIC "assim que houver ciencia" - guidance sugere 15 dias uteis; a titulares se envolve risco elevado
- **Idade minima:** menor de 18 com consentimento parental (art. 7 do Decreto 1377)
- **Foro consumidor:** Ley 1480 arts. 56-58 - foro alternativo do consumidor
- **Registro:** **RNBD - Registro Nacional de Bases de Datos** obrigatorio para responsaveis com receita > topes SIC ou tratamento em larga escala. Verificar se seu app atende ao volume; se sim, registrar em https://www.sic.gov.co/rnbd
- **Idioma:** espanhol obrigatorio
- **Obs.:** Colombia e um dos regimes mais rigorosos da regiao. Se lancar comercialmente com receita relevante, obrigatorio consultar advogado local para verificar registro RNBD.

---

## 5. MEXICO

- **Lei principal:** LFPDPPP - Ley Federal de Proteccion de Datos Personales en Posesion de los Particulares (2010) + LGPDPPSO (2017) para setor publico + LFPC (Consumidor)
- **Autoridade:** INAI - Instituto Nacional de Transparencia, Acceso a la Informacion y Proteccion de Datos Personales - https://home.inai.org.mx
- **Consentimento:** **PREVIO OBRIGATORIO** (art. 8), com excecoes limitadas. Aviso de privacidad obrigatorio.
- **Prazo titular:** 20 dias uteis para responder (art. 32)
- **Prazo incidente:** notificacao ao titular "sem demora"; a INAI se afetar direitos patrimoniais/morais significativos
- **Idade minima:** menor de 18 com consentimento parental (LGPDPPSO art. 20 aplicavel por analogia)
- **Foro consumidor:** LFPC art. 90 - domicilio do consumidor; PROFECO como orgao mediador
- **Registro:** nao ha registro obrigatorio, mas **aviso de privacidad** em 3 formatos:
  - **Integral:** completo, em URL publica ou arquivo apresentado ao titular
  - **Simplificado:** resumo com link ao integral
  - **Corto:** minimo essencial para casos de coleta imediata (ex.: banner)
- **Idioma:** espanhol obrigatorio
- **Obs.:** Nao esqueca de estruturar "aviso de privacidad" nos 3 formatos. Guidance INAI: https://home.inai.org.mx/?page_id=1633

---

## 6. PERU

- **Lei principal:** Ley 29.733 (Ley de Proteccion de Datos Personales) + Reglamento (DS-003-2013-JUS) + Codigo de Proteccion y Defensa del Consumidor (Ley 29.571)
- **Autoridade:** ANPD Peru - https://www.gob.pe/anpd (dentro do Ministerio de Justicia)
- **Consentimento:** **PREVIO EXPRESSO OBRIGATORIO** (art. 5), com excecoes reduzidas
- **Prazo titular:** 20 dias uteis para responder acesso; 10 dias uteis para atualizar/rectificar/cancelar/opor-se; 30 dias uteis para portabilidade
- **Prazo incidente:** notificacao a ANPD sem demora indevida
- **Idade minima:** menor de 14 com consentimento parental (art. 14)
- **Foro consumidor:** Codigo art. 63 - domicilio do consumidor; INDECOPI como orgao competente
- **Registro:** **Registro Nacional de Proteccion de Datos Personales** obrigatorio para responsaveis de bancos de dados. Se seu app atinge volume relevante, registrar via https://www.gob.pe/institucion/minjus
- **Idioma:** espanhol obrigatorio
- **Obs.:** Peru tem regime de sancoes ate 100 UIT para infracoes muito graves. Considere registro se lancamento comercial relevante.

---

## 7. URUGUAI

- **Lei principal:** Ley 18.331 (Proteccion de Datos Personales y Accion de Habeas Data) + Decreto 414/2009 + Ley 17.250 (Consumidor)
- **Autoridade:** URCDP - Unidad Reguladora y de Control de Datos Personales - https://www.gub.uy/unidad-reguladora-control-datos-personales
- **Consentimento:** exige consentimento previo, informado, livre e expresso (art. 9)
- **Prazo titular:** 5 dias uteis para responder acesso; 5 dias uteis para rectificacao (art. 15)
- **Prazo incidente:** notificacao a URCDP em ate 72 horas (Dec 64/020)
- **Idade minima:** menor de 13 com consentimento parental (art. 10 Decreto 64/020)
- **Foro consumidor:** Ley 17.250 art. 32 - domicilio do consumidor
- **Registro:** Registro de Bases de Datos junto a URCDP - obrigatorio para responsaveis. Verificar se seu app se enquadra em isencao para tratamento com finalidade exclusiva de gestao interna.
- **Idioma:** espanhol obrigatorio
- **Obs.:** Uruguai reconhecido como "adequado" pela UE - facilita transferencia. Regime relativamente maduro; sancoes ate 500.000 UI.

---

## 8. COSTA RICA

- **Lei principal:** Ley 8.968 (Proteccion de la Persona frente al Tratamiento de sus Datos Personales) + Ley 7.472 (Consumidor)
- **Autoridade:** PRODHAB - Agencia de Proteccion de Datos de los Habitantes - https://www.prodhab.go.cr
- **Consentimento:** **PREVIO INFORMADO EXPRESSO** (art. 5)
- **Prazo titular:** 5 dias uteis para responder consultas (Reglamento art. 33)
- **Prazo incidente:** notificacao a PRODHAB sem demora
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** Ley 7.472 art. 40 - domicilio do consumidor; Comision Nacional del Consumidor
- **Registro:** Registro de Bases de Datos junto a PRODHAB - obrigatorio para responsaveis
- **Idioma:** espanhol obrigatorio
- **Obs.:** Multas ate 30 salarios base (aprox USD 10.000-30.000).

---

## 9. PANAMA

- **Lei principal:** Ley 81 de 2019 (Proteccion de Datos Personales) + Ley 45 (Consumidor)
- **Autoridade:** ANTAI - Autoridad Nacional de Transparencia y Acceso a la Informacion - https://www.antai.gob.pa
- **Consentimento:** **PREVIO INFORMADO EXPRESSO** (art. 4)
- **Prazo titular:** 15 dias corridos para responder
- **Prazo incidente:** notificacao a ANTAI em ate 72 horas
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** Ley 45 art. 84 - domicilio do consumidor; ACODECO como orgao competente
- **Registro:** nao ha registro geral, mas ANTAI pode determinar
- **Idioma:** espanhol obrigatorio
- **Obs.:** Multas ate USD 10.000 por infracao grave.

---

## 10. EQUADOR

- **Lei principal:** LOPDP - Ley Organica de Proteccion de Datos Personales (2021) + Ley Organica de Defensa del Consumidor
- **Autoridade:** Superintendencia de Proteccion de Datos Personales (em estruturacao)
- **Consentimento:** **PREVIO EXPRESSO OBRIGATORIO** (GDPR-like), art. 7
- **Prazo titular:** 15 dias corridos para responder (art. 12)
- **Prazo incidente:** notificacao a autoridade em ate 72 horas
- **Idade minima:** menor de 15 com consentimento parental (art. 21)
- **Foro consumidor:** Ley Organica de Defensa del Consumidor art. 45 - domicilio do consumidor
- **Registro:** nao ha registro geral obrigatorio
- **Idioma:** espanhol obrigatorio
- **Obs.:** LOPDP e clone GDPR - mais restritivo. Direitos incluem portabilidade, oposicao a decisoes automatizadas, direito ao esquecimento. Multas ate 1% do faturamento anual.

---

## 11. REPUBLICA DOMINICANA

- **Lei principal:** Ley 172-13 (Proteccion Integral de los Datos Personales) + Ley 358-05 (Consumidor)
- **Autoridade:** nao ha autoridade unica; INDOTEL, Superintendencia de Bancos, e Pro-Consumidor atuam
- **Consentimento:** **PREVIO OBRIGATORIO** (art. 6)
- **Prazo titular:** 10 dias uteis
- **Prazo incidente:** notificacao sem demora
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** Ley 358-05 art. 129 - domicilio do consumidor
- **Registro:** nao ha registro geral
- **Idioma:** espanhol obrigatorio
- **Obs.:** Sancoes ate 200 salarios minimos.

---

## 12. NICARAGUA

- **Lei principal:** Ley 787 (Ley de Proteccion de Datos Personales) - 2012 + Ley 842 (Consumidor)
- **Autoridade:** DIPRODAP - Direccion de Proteccion de Datos Personales (dentro do Ministerio de Hacienda y Credito Publico)
- **Consentimento:** **PREVIO EXPRESSO OBRIGATORIO** (art. 5)
- **Prazo titular:** 5 dias uteis para acesso; 5 dias para rectificacao (art. 15)
- **Prazo incidente:** notificacao sem demora indevida
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** domicilio do consumidor
- **Registro:** Registro Nacional de Ficheros junto a DIPRODAP - obrigatorio para responsaveis
- **Idioma:** espanhol obrigatorio
- **Obs.:** Aplicacao limitada na pratica; regime relativamente jovem.

---

## 13. CUBA

- **Lei principal:** Decreto-Ley 149 de 2020 (proteccion de datos personales)
- **Autoridade:** Ministerio de Justicia - https://www.minjus.gob.cu
- **Consentimento:** exige consentimento; regime pouco desenvolvido
- **Prazo titular:** nao especificado em detalhe; recomendado seguir padrao regional (15 dias)
- **Prazo incidente:** nao especificado
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** legislacao consumerista restrita
- **Registro:** nao aplicavel na pratica
- **Idioma:** espanhol
- **Obs.:** **Cuba esta sob embargo dos EUA**. Ao publicar via App Store, verificar se o app esta disponivel em Cuba. Google Play tem disponibilidade limitada. Considerar excluir Cuba do rollout de paises se app tiver operacoes tributaveis. Consultar sobre restricoes OFAC se voce for cidadao americano ou residente permanente EUA.

---

## 14. PARAGUAI

- **Lei principal:** Ley 6.534/2020 (Proteccion de Datos Personales de caracter Crediticio) - **NAO cobre dados pessoais em geral**. Projeto de lei geral em tramitacao.
- **Autoridade:** Ministerio de Justicia (regime transitorio) - https://www.ministeriodejusticia.gov.py
- **Consentimento:** por analogia a principios constitucionais de habeas data, recomendavel consentimento previo expresso
- **Prazo titular:** nao definido em lei geral; recomendado seguir padrao regional (15 dias)
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental
- **Foro consumidor:** Ley 1.334/98 - domicilio do consumidor
- **Registro:** nao aplicavel
- **Idioma:** espanhol obrigatorio (e guarani como cooficial)
- **Obs.:** Regime frouxo, mas protecao constitucional de habeas data (art. 135 CN). Se projeto atual de lei geral for aprovado, atualizar politica.

---

## 15. VENEZUELA

- **Lei principal:** Constituicao (art. 28 - habeas data). **Nao ha lei geral de protecao de dados vigente**. Ley Especial contra Delitos Informaticos (2001) cobre aspectos limitados.
- **Autoridade:** nao ha autoridade especifica; recorrer a tribunais ordinarios em acao de habeas data
- **Consentimento:** por analogia a principios constitucionais, recomendavel consentimento informado
- **Prazo titular:** nao definido; recomendado 15 dias
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental (por analogia)
- **Foro consumidor:** Ley Organica del Sistema de Precios Justos - domicilio do consumidor
- **Registro:** nao aplicavel
- **Idioma:** espanhol
- **Obs.:** **Situacao politico-economica instavel**. Sancoes EUA/UE afetam movimento financeiro. Se voce for cidadao americano ou residente permanente EUA, verifique OFAC antes de comercializar (aunque a monetizacao via Google Play/App Store seja gerenciada pelas lojas). Considerar excluir Venezuela do rollout se plano de assinatura, dado que reembolsos podem ser complexos.

---

## 16. BOLIVIA

- **Lei principal:** Constituicao (art. 130 - habeas data). Sem lei geral. Ley 164/2011 (Telecomunicaciones) cobre aspectos indiretos.
- **Autoridade:** ATT - Autoridad de Regulacion y Fiscalizacion de Telecomunicaciones (limitada)
- **Consentimento:** recomendavel consentimento previo por analogia
- **Prazo titular:** nao definido; recomendado 15 dias
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental (por analogia constitucional)
- **Foro consumidor:** Ley 453 - domicilio do consumidor
- **Registro:** nao aplicavel
- **Idioma:** espanhol (e linguas nativas como cooficiais)
- **Obs.:** Regime frouxo, projeto de lei geral em tramitacao.

---

## 17. GUATEMALA

- **Lei principal:** Constituicao (art. 31 - habeas data) + Ley de Acceso a la Informacion Publica (Decreto 57-2008, cobre setor publico). **Nao ha lei geral para setor privado.**
- **Autoridade:** PDH - Procuraduria de los Derechos Humanos (setor publico)
- **Consentimento:** recomendavel consentimento previo por analogia
- **Prazo titular:** nao definido; recomendado 15 dias
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental (por analogia)
- **Foro consumidor:** Decreto 006-2003 (Consumidor) - domicilio do consumidor; DIACO
- **Registro:** nao aplicavel
- **Idioma:** espanhol
- **Obs.:** Projeto de lei em tramitacao ha varios anos.

---

## 18. HONDURAS

- **Lei principal:** Constituicao (art. 76 - protecao de vida privada). **Nao ha lei geral.** Ley de Transparencia (2006) cobre setor publico.
- **Autoridade:** IAIP - Instituto de Acceso a la Informacion Publica (limitada ao setor publico)
- **Consentimento:** recomendavel consentimento previo por analogia
- **Prazo titular:** nao definido; recomendado 15 dias
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental (por analogia)
- **Foro consumidor:** Decreto 24-2008 (Consumidor) - domicilio do consumidor; DGP
- **Registro:** nao aplicavel
- **Idioma:** espanhol
- **Obs.:** Regime muito frouxo. Aplicar padrao mais restritivo da regiao por seguranca.

---

## 19. EL SALVADOR

- **Lei principal:** Constituicao (art. 2 - protecao da esfera privada). **Nao ha lei geral.** Projeto em tramitacao.
- **Autoridade:** IAIP - Instituto de Acceso a la Informacion Publica (limitada)
- **Consentimento:** recomendavel consentimento previo por analogia
- **Prazo titular:** nao definido; recomendado 15 dias
- **Prazo incidente:** nao definido
- **Idade minima:** menor de 18 com consentimento parental (por analogia)
- **Foro consumidor:** Ley de Proteccion al Consumidor - domicilio do consumidor; Defensoria del Consumidor
- **Registro:** nao aplicavel
- **Idioma:** espanhol
- **Obs.:** Considere as recentes politicas de Bitcoin e restricoes governamentais - impacto operacional pode variar.

---

## 20. Resumo consolidado

| Pais | Consentimento | Prazo titular | Prazo incidente | Registro |
|---|---|---|---|---|
| Brasil | Base legal (LGPD) | 15 dias | 2 dias uteis | nao |
| Argentina | Previo expresso | 10 dias | Sem demora | RNBD (parcial) |
| Chile (pre-2026) | Amplo | 2 dias uteis | - | nao |
| Chile (pos-2026) | Explicito p/ sensiveis | 30 dias | Sem demora | nao |
| Colombia | **Previo expresso** | 15 dias uteis | 15 dias uteis | **RNBD obrigatorio** |
| Mexico | **Previo expresso** | 20 dias uteis | Sem demora | Aviso de privacidad |
| Peru | **Previo expresso** | 20 dias uteis | Sem demora | Registro obrigatorio |
| Uruguai | Previo expresso | 5 dias uteis | 72 horas | Registro obrigatorio |
| Costa Rica | **Previo expresso** | 5 dias uteis | Sem demora | Registro obrigatorio |
| Panama | **Previo expresso** | 15 dias | 72 horas | nao |
| Equador | **Previo expresso** | 15 dias | 72 horas | nao |
| Rep. Dominicana | Previo | 10 dias uteis | Sem demora | nao |
| Nicaragua | Previo expresso | 5 dias uteis | Sem demora | Registro obrigatorio |
| Cuba | Consentimento | Nao definido | Nao definido | nao |
| Paraguai | Por analogia | Nao definido | Nao definido | nao |
| Venezuela | Por analogia | Nao definido | Nao definido | nao |
| Bolivia | Por analogia | Nao definido | Nao definido | nao |
| Guatemala | Por analogia | Nao definido | Nao definido | nao |
| Honduras | Por analogia | Nao definido | Nao definido | nao |
| El Salvador | Por analogia | Nao definido | Nao definido | nao |

**Regra pratica adotada nos documentos versao 5:**

- Consentimento **previo expresso** (banner bloqueante) em: Colombia, Peru, Mexico, Ecuador, Costa Rica, Panama, Nicaragua, Rep. Dominicana.
- Consentimento **informado com opt-out** em: Brasil, Argentina, Chile (ate 2026), Uruguai.
- **Fallback restritivo** (previo expresso) em: Venezuela, Bolivia, Guatemala, Honduras, El Salvador, Paraguai, Cuba (por precaucao).

**Prazo de resposta a titular unificado adotado:** 15 dias corridos (dentro dos prazos legais de todos os paises exceto Costa Rica, Uruguai e Nicaragua onde e mais curto - nesses paises, responder em ate 5 dias uteis para nao violar).

**Prazo de notificacao de incidente unificado:** 72 horas para paises com prazo definido; sem demora indevida onde nao houver prazo.

---

## 21. Sobre embargo e restricoes OFAC

O Desenvolvedor e residente no Brasil. Se voce for cidadao ou residente permanente dos EUA e desejar comercializar em Cuba, Venezuela ou em qualquer regiao sob sancao OFAC (por exemplo, regioes especificas na fronteira Colombia-Venezuela), consulte advogado antes. Google Play e Apple ja fazem filtragem OFAC nas lojas.

Recomendacao: para a versao inicial LATAM, **excluir Cuba e Venezuela da lista de paises de distribuicao** ate estabilizar operacao e ter clareza sobre implicacoes tributarias/regulatorias. Ativar quando desejar formalmente.

---

## 22. Impostos, faturamento e regime tributario

Google Play e Apple gerenciam automaticamente:
- IVA/IGV/IVE de cada pais
- Retencoes fiscais requeridas
- Taxa de conversao cambial

O que voce recebe e o valor liquido apos deducoes. Para efeitos de contabilidade brasileira:
- Registrar receita bruta e retencoes internacionais
- Aplicar credito de imposto pago no exterior quando cabivel (regime de tributacao pessoa fisica ou juridica)
- Considerar migrar para MEI ou Simples Nacional se receita superior a limites definidos anualmente

**Contadores especializados em desenvolvedores mobile:** custo entre R$ 200-800/mes dependendo do volume. Retorna em economia fiscal quando volume >= R$ 30.000/ano.
