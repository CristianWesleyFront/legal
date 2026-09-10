# REPRESENTANTE UE (GDPR ART. 27)

Guia para contratar representante formal na UE quando exigido ou recomendado.

## Quando e obrigatorio

O GDPR art. 27(1) exige que controladores fora da UE que oferecam bens/servicos a residentes UE ou monitorem seu comportamento designem representante escrito na UE.

**Excecoes (art. 27(2)):**
- Tratamento **ocasional**
- Que **nao inclua**, em larga escala, dados sensiveis (art. 9) ou dados de infracoes (art. 10)
- Que seja **improvavel de resultar em risco aos direitos e liberdades** das pessoas naturais

Para app com telemetria + ads personalizados servidos a residentes UE de forma continuada, a excecao **provavelmente nao se aplica**. Portanto, se voce lancar comercialmente na UE, deve contratar representante.

## Interpretacao pragmatica

- **<1.000 usuarios UE ativos:** risco fiscalizatorio baixo; muitos desenvolvedores pequenos operam sem representante formal, assumindo o risco.
- **1.000 - 100.000 usuarios UE:** contratar representante e prudente. Custo baixo (EUR 30-100/mes).
- **>100.000 usuarios UE:** obrigatorio na pratica. Autoridades supervisoras europeias comecaram a fiscalizar apps sem representante em 2023-2024.

## Servicos recomendados (2026)

### Prighter (https://prighter.com)
- Precos a partir de EUR 39/mes para representante UE
- Cobre GDPR + UK GDPR + representante Swiss FADP (se precisar)
- Portal para receber requisicoes de titulares e escalar para voce
- Base em Vienna, Austria

### EDPO - European Data Protection Office (https://www.edpo.com)
- A partir de EUR 89/mes para representante UE
- Cobre UE + UK
- Portal + templates de resposta
- Base em Bruxelas, Belgica

### VeraSafe (https://www.verasafe.com)
- A partir de USD 500/ano (menor custo anual)
- Cobre UE, UK, Swiss
- Menos suporte manual, mais automatizado
- Base nos EUA com escritorios na Europa

### Aphaia (https://aphaia.co.uk)
- A partir de EUR 500/ano (representante UK apenas) ou EUR 900/ano (UE + UK)
- Escritorio de advocacia real, oferece consultoria alem do papel de representante
- Base em Londres

### DPO Europe (https://dpoeurope.com)
- Combina representante UE + DPO externo se necessario
- Precos sob consulta (geralmente EUR 100-200/mes)

## Como decidir

| Perfil | Recomendacao |
|---|---|
| Comeco pequeno (<5.000 UE users), quer custo baixo | VeraSafe (USD 500/ano) |
| Volume medio, quer suporte responsivo | Prighter (EUR 39/mes) |
| Volume medio a alto, quer relatorio profissional | EDPO (EUR 89/mes) |
| Quer combinar com aconselhamento juridico | Aphaia ou DPO Europe |

## Passos apos contratar

1. Assinar contrato de designacao de representante.
2. Receber endereco e contato oficial UE do representante.
3. **Atualizar a Politica de Privacidade** com nome, endereco e e-mail do representante (Secao 14 do arquivo `politica-privacidade-pt.md` e `politica-privacidade-en.md`).
4. Atualizar Data Safety form da Google Play com informacao de representante.
5. Atualizar App Privacy no App Store Connect (se iOS).
6. Configurar redirecionamento: requisicoes GDPR chegam primeiro ao representante que triage e encaminha para voce.
7. Guardar copia do contrato de designacao (documento probatorio).

## Placeholder para uso enquanto voce nao contrata

Se optar por lancar UE em pequena escala assumindo o risco antes de contratar representante formal, use este texto na Politica de Privacidade:

```
EU representative (GDPR art. 27): The Developer has assessed
that current EU processing volume qualifies for the exception
under Article 27(2) GDPR (occasional processing, no sensitive
data at scale, limited risk). If you are an EU resident and
wish to contact the Developer regarding your data rights,
please email suportccapps@gmail.com. Formal representative
designation will be made if processing volume increases.
```

Isso NAO E uma defesa juridica solida se voce for auditado; e apenas uma explicacao razoavel para operacao inicial. Contrate representante formal assim que possivel.

## Aviso importante

**Ter representante UE nao afasta sua responsabilidade como controlador.** O representante e o ponto de contato local; voce continua sendo o responsavel primario pelo compliance GDPR. O representante pode ser multado tambem, mas voce e o alvo principal.

O representante tambem tem que manter registro dos tratamentos (ROPA) - eles geralmente pedem para voce fornecer o ROPA anualmente para revisao. Ter isso pronto acelera onboarding.
