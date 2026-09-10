# TEXTOS IN-APP - VERSAO LATAM (BR + America Latina e Central)

Textos prontos para o Aplicativo detectar regiao e servir o fluxo correto. O idioma padrao segue o `Locale` do dispositivo (PT para Brasil, ES para demais paises hispanoamericanos, com fallback para ES).

---

## 1. Deteccao de regiao e fluxo

```
1. Ler Locale.getDefault().getCountry() ou equivalente iOS
2. Consultar geo-IP (aproximado, nao GPS) como fallback
3. Definir fluxo de consentimento:

   - BR: banner simples de aceite (LGPD)
   - AR, UY, CL: consentimento com opcao clara de opt-out
   - CO, PE, MX, EC, CR, PA, DO, NI: consentimento previo expresso (banner bloqueante)
   - VE, BO, GT, HN, SV, PY, CU: banner informativo (por analogia ao mais restritivo aplicavel na regiao)
   - Fallback default: banner bloqueante com consentimento previo expresso (mais restritivo)

4. Guardar decisao + timestamp + versao da politica aceita.
5. Idioma da UI:
   - BR -> PT-BR
   - Todos os hispanoamericanos -> ES (variante neutra)
   - Fallback -> idioma do sistema
```

---

## 2. Banner inicial - Brasil (PT-BR)

Titulo: **Sua privacidade importa**

Corpo:
```
Coletamos dados de uso (Firebase Analytics) e exibimos anuncios
(Google AdMob) para manter o app gratuito. Voce pode:

- Aceitar tudo para continuar com a versao gratuita
- Ajustar preferencias (opt-out de personalizacao de anuncios)
- Assinar plano pago para remover anuncios

Leia nossa Politica de Privacidade e Termos de Uso.
```

Botoes: [Aceitar tudo] [Ajustar preferencias] [Ver planos pagos]

---

## 3. Banner inicial - Paises com consentimento previo expresso (ES)

Aplicavel a: Colombia, Peru, Mexico, Ecuador, Costa Rica, Panama, Rep. Dominicana, Nicaragua.

Titulo: **Su privacidad importa**

Corpo:
```
Antes de continuar necesitamos su consentimiento expreso para:

[ ] Recopilar datos de uso agrupados (Firebase Analytics)
    para mejorar la aplicacion
[ ] Mostrar anuncios personalizados (Google AdMob) segun
    intereses inferidos
[ ] Procesar su suscripcion o compra unica cuando adquiera
    un plan pago (RevenueCat + Google Play / Apple)

Puede aceptar solo lo necesario. Sin marcar los dos primeros,
la aplicacion funciona con analytics minimo y anuncios
contextuales (no personalizados).

Puede cambiar estas preferencias en cualquier momento en
Configuracion -> Privacidad.
```

Botoes: [Aceptar seleccion] [Ver Politica de Privacidad] [Ver Terminos]

**Importante:** o botao "Aceptar seleccion" so deve ser habilitado depois que o usuario interagir com pelo menos um dos checkboxes. Nada de "aceitar tudo" por default.

---

## 4. Banner inicial - Argentina, Chile, Uruguai (ES)

Titulo: **Su privacidad importa**

Corpo:
```
Recopilamos datos de uso (Firebase Analytics) y mostramos
anuncios (Google AdMob) para mantener la aplicacion gratuita.
Puede:

- Aceptar todo para continuar con la version gratuita
- Ajustar preferencias (opt-out de personalizacion de anuncios)
- Suscribirse a un plan pago para eliminar anuncios

Lea nuestra Politica de Privacidad y Terminos de Uso.
```

Botoes: [Aceptar todo] [Ajustar preferencias] [Ver planes pagos]

---

## 5. Banner inicial - Fallback (paises sem legislacao especifica)

Aplicavel a: Venezuela, Bolivia, Guatemala, Honduras, El Salvador, Paraguai, Cuba.

Usar o mesmo banner de consentimiento previo expresso (secao 3), ES.

---

## 6. Tela "Sobre" / "Acerca de"

### PT-BR (Brasil)

```
Sobre este aplicativo

- Desenvolvedor: Cristian Wesley Correia de Oliveira
- Versao do app: [X.Y.Z]
- App Instance ID: [ID gerado pelo Firebase - copiar]

Documentos legais:
[Politica de Privacidade] [Termos de Uso]

Requisicoes de titular:
Para exercer seus direitos (acesso, correcao, exclusao,
oposicao, portabilidade), envie e-mail para
suportccapps@gmail.com informando o App Instance ID acima.
Prazo de resposta: ate 15 dias corridos.

Autoridade supervisora no Brasil: ANPD - www.gov.br/anpd
```

### ES (paises hispanoamericanos)

```
Acerca de esta aplicacion

- Desarrollador: Cristian Wesley Correia de Oliveira
- Version de la aplicacion: [X.Y.Z]
- App Instance ID: [ID generado por Firebase - copiar]

Documentos legales:
[Politica de Privacidad] [Terminos de Uso] [Anexo por pais]

Solicitudes de titular:
Para ejercer sus derechos ARCO (Acceso, Rectificacion,
Cancelacion, Oposicion) y portabilidad donde aplique,
envie correo a suportccapps@gmail.com informando el
App Instance ID de arriba. Plazo de respuesta: hasta
15 dias corridos.

Autoridad supervisora: consulte anexo-por-pais.md para
la autoridad correspondiente a su pais.
```

Botoes: [Copiar App Instance ID] [Restaurar compras] [Contactar soporte]

---

## 7. Tela de assinatura / suscripcion

### PT-BR

```
Escolha seu plano

Plano Mensal: R$ X,XX/mes (renovacao automatica)
Plano Anual: R$ X,XX/ano (renovacao automatica) - economize XX%
Premium Vitalicio: R$ X,XX (pagamento unico, sem renovacao)

Beneficios:
- Sem anuncios
- Todas as funcionalidades premium desbloqueadas
- Restaurar em outros dispositivos com a mesma conta Google/Apple

Cobranca pela Google Play/App Store. Pode cancelar
assinaturas ate 24 horas antes da renovacao pela loja.

Direito de arrependimento (CDC art. 49): 7 dias corridos a
partir da compra. Primeiro solicite reembolso na loja
(Google Play ou App Store); se recusado, contate
suportccapps@gmail.com.

Sobre "Premium Vitalicio": acesso enquanto o app estiver
disponivel na loja onde foi comprado. Descontinuacao em
ate 2 anos gera reembolso proporcional.
```

Botoes: [Assinar Mensal] [Assinar Anual] [Comprar Vitalicio] [Restaurar compras]

### ES

```
Elija su plan

Plan Mensual: $X,XX/mes (renovacion automatica)
Plan Anual: $X,XX/ano (renovacion automatica) - ahorre XX%
Premium Vitalicio: $X,XX (pago unico, sin renovacion)

Beneficios:
- Sin anuncios
- Todas las funcionalidades premium desbloqueadas
- Restaurar en otros dispositivos con la misma cuenta Google/Apple

Cobro por Google Play/App Store. Puede cancelar suscripciones
hasta 24 horas antes de la renovacion en la tienda.

Derecho de retracto: varia por pais. Consulte los Terminos
de Uso, seccion 7.4. Primero solicite reembolso en la tienda;
si es rechazado, contacte suportccapps@gmail.com.

Sobre "Premium Vitalicio": acceso mientras la app este
disponible en la tienda donde fue comprada. Descontinuacion
en hasta 2 anos genera reembolso proporcional.
```

Botoes: [Suscribir Mensual] [Suscribir Anual] [Comprar Vitalicio] [Restaurar compras]

---

## 8. Consentimento para publicidade personalizada (renovavel)

### PT-BR
```
Anuncios personalizados

Podemos personalizar anuncios com base em interesses inferidos
pela Google. Voce quer ver anuncios personalizados (que geram
mais receita e ajudam a manter o app gratuito) ou apenas
anuncios contextuais (menos relevantes, mas sem uso do seu
perfil publicitario)?
```

Botoes: [Personalizados] [Apenas contextuais]

### ES
```
Anuncios personalizados

Podemos personalizar anuncios en base a intereses inferidos
por Google. Prefiere ver anuncios personalizados (generan
mas ingresos y ayudan a mantener la app gratuita) o solo
anuncios contextuales (menos relevantes, sin uso de su
perfil publicitario)?
```

Botoes: [Personalizados] [Solo contextuales]

---

## 9. Prompt ATT (iOS - todos os paises)

**Titulo (limite Apple):** `Permitir ver anuncios mas relevantes`

**Motivo (limite ~175 chars):**

PT-BR: `Permita que nossos parceiros de publicidade usem o identificador do seu dispositivo para exibir anuncios mais relevantes. Isso ajuda a manter o app gratuito.`

ES: `Permita que nuestros socios publicitarios usen el identificador de su dispositivo para mostrar anuncios mas relevantes. Ayuda a mantener la aplicacion gratuita.`

Chamado apos consentimento inicial (banner LATAM). Se usuario recusar, servir apenas anuncios contextuais.

---

## 10. Preferencias de privacidade (Configuracao)

Menu unico bilingue, com toggles:

- [Toggle] Analytics agregado (Firebase)
- [Toggle] Anuncios personalizados (AdMob)
- [Botao] Reiniciar / redefinir ID de anuncios (link ao sistema)
- [Botao] Solicitar acesso aos meus dados / Solicitud de acceso
- [Botao] Solicitar exclusao dos meus dados / Solicitud de eliminacion
- [Botao] Portabilidade dos meus dados (onde a lei local aplique) / Portabilidad
- [Botao] App Instance ID: [ID] (com "Copiar")
- [Link] Politica de Privacidade / Politica de Privacidad
- [Link] Termos de Uso / Terminos de Uso
- [Link] Anexo por pais / Anexo por pais

---

## 11. Fluxo de exclusao "in-app"

### PT-BR
```
Excluir meus dados

Ao clicar em "Confirmar exclusao":

1. Seus dados no dispositivo (SQLite + arquivos) serao apagados.
2. Enviaremos requisicao ao Firebase Analytics para excluir seu
   App Instance ID (leva ate 63 dias).
3. Sua assinatura ativa nao sera cancelada automaticamente -
   voce precisa cancelar na Google Play / App Store.

Deseja continuar?
```

### ES
```
Eliminar mis datos

Al presionar "Confirmar eliminacion":

1. Sus datos en el dispositivo (SQLite + archivos) seran borrados.
2. Enviaremos solicitud a Firebase Analytics para eliminar su
   App Instance ID (toma hasta 63 dias).
3. Su suscripcion activa no se cancelara automaticamente -
   debe cancelarla en Google Play / App Store.

Desea continuar?
```

Botoes: [Confirmar] [Cancelar]

---

## 12. Notificacao de alteracao de politica

### PT-BR
```
Atualizamos nossa Politica de Privacidade e Termos de Uso.

Principais mudancas:
- [Item 1]
- [Item 2]

Nova politica entra em vigor em [DATA].

[Ler agora] [Aceitar] [Depois]
```

### ES (paises com consentimento previo expresso - REACEITE OBRIGATORIO)
```
Actualizamos nuestra Politica de Privacidad y Terminos de Uso.

Cambios principales:
- [Item 1]
- [Item 2]

Para continuar usando la aplicacion, debe aceptar la nueva
politica. Vigencia: [FECHA].

[Leer y aceptar] [Rechazar y desinstalar]
```

Para AR, CL, UY (aceite tacito permitido em muitos casos):
```
Actualizamos nuestra Politica de Privacidad y Terminos de Uso.

Cambios principales:
- [Item 1]
- [Item 2]

Nueva politica en vigor desde [FECHA].

[Leer ahora] [Aceptar] [Mas tarde]
```

---

## 13. Textos de rodape (bilingue)

### Loja (Google Play / App Store) - descricao

PT-BR:
```
Politica de Privacidade: [URL]
Termos de Uso: [URL]
Suporte: suportccapps@gmail.com
```

ES:
```
Politica de Privacidad: [URL]
Terminos de Uso: [URL]
Soporte: suportccapps@gmail.com
```

---

## 14. Comunicacao em caso de incidente de seguranca

Modelo generico, ajustar por pais (ver anexo-por-pais.md para prazos):

### PT-BR
```
Incidente de seguranca - notificacao

Data do incidente: [DATA]
Natureza: [descrever]
Dados afetados: [listar categorias]
Riscos potenciais: [listar]
Medidas adotadas: [listar]
Recomendacao: [passos que o usuario deve tomar]
Contato: suportccapps@gmail.com

Autoridade supervisora foi/sera notificada conforme lei
aplicavel: [ANPD/AAIP/SIC/INAI/etc].
```

### ES
```
Incidente de seguridad - notificacion

Fecha del incidente: [FECHA]
Naturaleza: [describir]
Datos afectados: [listar categorias]
Riesgos potenciales: [listar]
Medidas adoptadas: [listar]
Recomendacion: [pasos que el usuario debe tomar]
Contacto: suportccapps@gmail.com

La autoridad supervisora ha sido/sera notificada segun ley
aplicable: [ANPD/AAIP/SIC/INAI/etc].
```

---

## 15. Data Safety (Play Console) e Nutrition Label (App Store) - LATAM

Declarar (mesmo que para versao BR-only), pois todos os paises da regiao contam com apps nas mesmas lojas:

- Firebase Analytics: identificadores do dispositivo, atividade no app, informacao aproximada de localizacao (nao vinculada a identidade, nao compartilhada com terceiros para outros fins alem de analytics interno)
- AdMob: identificadores do dispositivo, atividade no app (vinculada a identidade e compartilhada com terceiros para publicidade)
- RevenueCat: identificadores da compra (vinculado a identidade, compartilhado para gestao de assinatura)
- Local (SQLite): dados criados pelo usuario (nao coletados / nao saem do dispositivo)
