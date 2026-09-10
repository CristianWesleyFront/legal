# POLITICA DE PRIVACIDAD

**Version:** 2.0
**Fecha de vigencia:** [FECHA - COMPLETAR]
**Ultima actualizacion:** [FECHA - COMPLETAR]

> Version para operacion en **Brasil + America Latina y Central**. Cubre LGPD (Brasil), Ley 25.326 (Argentina), LFPDPPP y LGPDPPSO (Mexico), Ley 21.719 y Ley 19.628 (Chile), Ley 1581/2012 (Colombia), Ley 29.733 (Peru), Ley 18.331 (Uruguay), Ley 8.968 (Costa Rica), Ley 81 (Panama), LOPDP (Ecuador), Ley 172-13 (Rep. Dominicana), Ley 787 (Nicaragua), Decreto-Ley 149 (Cuba), Ley 6.534 (Paraguay), y paises sin legislacion especifica (Venezuela, Bolivia, Guatemala, Honduras, El Salvador) por analogia a principios de habeas data constitucional.

## 1. Identificacion del Responsable del Tratamiento

- **Responsable:** Cristian Wesley Correia de Oliveira (persona fisica, desarrollador autonomo)
- **Direccion postal:** [DIRECCION POSTAL - COMPLETAR]
- **Contacto y canal para solicitudes ARCO / de titulares:** suportccapps@gmail.com
- **Pais de establecimiento:** Brasil

**Estructura de acceso.** Actualmente, el Desarrollador opera como profesional autonomo sin colaboradores. Si contratara colaboradores que necesitaran acceso a datos personales, aplicara acuerdo de confidencialidad y limitacion de acceso. Esta Politica sera actualizada.

## 2. Ambito territorial

Se aplica a usuarios de las Aplicaciones residentes en Brasil y demas paises de America Latina y Central. Sujeta a los derechos irrenunciables previstos en la ley de proteccion de datos aplicable a cada usuario.

## 3. Definiciones

- **Datos personales:** informacion relacionada con una persona fisica identificada o identificable.
- **Tratamiento:** cualquier operacion sobre datos personales.
- **Titular:** usted.
- **Responsable:** el Desarrollador.
- **Encargado / sub-encargado:** tercero que trata datos por cuenta del Responsable.

## 4. Datos Recolectados

### 4.1 Datos almacenados EXCLUSIVAMENTE en su dispositivo

Todo contenido que usted crea (textos, notas, imagenes, archivos, configuraciones) queda en base de datos SQLite y sistema de archivos locales. **El Desarrollador no tiene acceso** ni transmite a servidores propios (no hay backend) ni terceros. Al desinstalar, esos datos se borran.

### 4.2 Telemetria - Google Analytics for Firebase

| Campo | Ejemplo | Finalidad |
|---|---|---|
| App Instance ID | identificador aleatorio SDK | distinguir instalaciones |
| Eventos de uso | pantallas, clics, tiempo de sesion | mejorar UX |
| Dispositivo | modelo, OS, version, idioma | diagnostico tecnico |
| Ubicacion aproximada | pais y ciudad por IP (no GPS) | estadisticas |
| Firebase Installation ID | entrega de configuraciones | operacion SDK |

Retencion Firebase: 14 meses (predeterminado).

- Politica Google/Firebase: https://policies.google.com/privacy
- Firebase y datos: https://firebase.google.com/support/privacy

### 4.3 Publicidad - Google AdMob

La Aplicacion muestra anuncios servidos por Google AdMob, incluyendo potencialmente anuncios personalizados basados en intereses inferidos. Datos recogidos:

- Android Advertising ID (AAID) - reiniciable en Configuracion de Android
- IDFA (iOS) - solo con autorizacion via App Tracking Transparency
- IP truncada, pais, idioma
- Modelo del dispositivo, OS
- Interacciones con anuncios
- Perfil publicitario mantenido por Google

**Como desactivar personalizacion:**
- Android: Configuracion -> Google -> Anuncios -> Restablecer / borrar ID de anuncios
- iOS: Configuracion -> Privacidad -> Rastreo -> desactivar
- O suscribirse a un plan de pago para eliminar anuncios

### 4.4 Gestion de suscripciones - RevenueCat

RevenueCat, Inc. (San Francisco, EE.UU.) trata App User ID anonimo, pais, moneda, producto adquirido, estado, fechas. No enviamos correo electronico ni nombre.

- https://www.revenuecat.com/privacy
- https://www.revenuecat.com/dpa

### 4.5 Compras y pagos

Google Play Billing (Android) o Apple StoreKit (iOS). El Desarrollador **no tiene acceso** a datos financieros (numero de tarjeta, cuenta bancaria).

### 4.6 Datos que NO recolectamos

Inicio de sesion, registro, sincronizacion en nube, salud, biometria, GPS preciso, contactos, llamadas, mensajes.

## 5. Bases de Licitud

El tratamiento se apoya en las siguientes bases, compatibles con toda la legislacion LATAM cubierta:

| Finalidad | Base |
|---|---|
| Funcionamiento de la Aplicacion | Ejecucion de contrato / prestacion del servicio solicitado |
| Analytics agregado | Interes legitimo (con opcion de opt-out) |
| Publicidad personalizada | Interes legitimo o consentimiento donde se exija |
| Procesamiento de compra/suscripcion | Ejecucion de contrato |
| Mejora y correccion de errores | Interes legitimo |
| Cumplimiento de obligaciones legales | Obligacion legal |
| Ejercicio de derechos en proceso | Ejercicio regular de derecho |

**Para paises que exigen consentimiento previo expreso** (Colombia Ley 1581, Peru Ley 29.733, Mexico LFPDPPP, entre otros): el Desarrollador presentara banner de aceptacion explicita antes de cualquier recoleccion de Analytics o personalizacion de anuncios. Usted puede retirar el consentimiento en cualquier momento en Configuracion -> Preferencias de privacidad.

## 6. Compartir con Terceros / Sub-encargados

| Sub-encargado | Finalidad | Ubicacion | Politica |
|---|---|---|---|
| Google LLC (Firebase Analytics) | Telemetria | EE.UU. + global | https://policies.google.com/privacy |
| Google LLC (AdMob) | Publicidad | EE.UU. + global | https://policies.google.com/privacy |
| Google LLC (Play Billing) | Cobro Android | Global | https://policies.google.com/privacy |
| Apple Inc. (StoreKit) | Cobro iOS | Global | https://www.apple.com/legal/privacy |
| RevenueCat, Inc. | Gestion de suscripciones | EE.UU. | https://www.revenuecat.com/privacy |

No vendemos, alquilamos ni negociamos datos.

## 7. Transferencia Internacional de Datos

Datos de telemetria, publicidad y suscripcion se procesan en infraestructura global de los sub-encargados, incluyendo Estados Unidos. Cada legislacion LATAM permite transferencia internacional bajo condiciones especificas:

- **Brasil (LGPD art. 33):** garantias contractuales.
- **Argentina (Ley 25.326 art. 12; Disp. 60-E/2016 AAIP):** nivel adecuado o clausulas modelo.
- **Colombia (Ley 1581 art. 26 + Decreto 1377):** nivel adecuado o autorizacion expresa.
- **Mexico (LFPDPPP art. 36):** informacion previa al titular.
- **Chile (Ley 21.719, vigencia dic 2026):** regimen GDPR-like con clausulas contractuales.
- **Peru (Ley 29.733 art. 15):** condicionada a nivel adecuado.
- **Uruguay (Ley 18.331 art. 23):** permitida (adecuacion UE).
- **Otros paises:** consentimiento informado y garantias contractuales.

Google y RevenueCat ofrecen clausulas contractuales estandar y certificaciones internacionales.

Al usar la Aplicacion, usted reconoce esta transferencia.

## 8. Retencion

- **Datos en su dispositivo:** hasta que usted borre/desinstale.
- **Analytics (Firebase):** 14 meses.
- **Publicidad (Google):** segun politica Google.
- **Suscripciones (RevenueCat + tiendas):** mientras el entitlement este activo + 5 anos despues de terminado (obligacion fiscal).
- **Solicitudes de titular:** 5 anos.

## 9. Derechos del Titular

Puede ejercer, gratuitamente, los derechos previstos en la ley aplicable a su pais. Derechos comunes en toda la region (variantes de **ARCO** - Acceso, Rectificacion, Cancelacion/Supresion, Oposicion):

- Acceso a sus datos personales
- Rectificacion de datos incorrectos o incompletos
- Cancelacion / supresion / eliminacion
- Oposicion al tratamiento
- Portabilidad (donde este previsto - Brasil, Chile post-2026, Colombia, Ecuador)
- Informacion sobre entidades con las que compartimos
- Revocacion del consentimiento
- Reclamo ante autoridad supervisora
- Habeas data (derecho constitucional en varios paises)

Plazos de respuesta varian por pais - detalles en `anexo-por-pais.md`. Plazo estandar adoptado por el Desarrollador: **maximo 15 dias corridos**, prorrogables cuando la ley local lo permita y la complejidad lo requiera.

**Como ejercer:**

Envie correo a **suportccapps@gmail.com** con asunto "Solicitud de Titular - [su pais]".

**Verificacion de identidad:** informe el **App Instance ID** mostrado en la pantalla "Acerca de" de la Aplicacion.

## 10. Menores de Edad

La Aplicacion **no esta dirigida a menores** y no recolectamos datos de menores sin consentimiento parental verificable. Edades minimas de consentimiento varian:

- Brasil (LGPD art. 14): <12 nino/a, <18 adolescente con consentimiento parental
- Argentina (proyecto 2026): 16 anos
- Colombia (Ley 1581 art. 7): <18 con consentimiento parental
- Mexico: consentimiento parental para <18
- Chile (Ley 21.719): 14 anos para consentimiento propio
- Peru: consentimiento parental para <14
- Uruguay: consentimiento parental para <13
- Costa Rica: consentimiento parental para <18
- Panama, Ecuador, Rep. Dominicana y demas: consentimiento parental para <18

Si identificamos recoleccion inadvertida, borraremos en hasta 30 dias tras conocimiento. Padres/tutores pueden solicitar la eliminacion via suportccapps@gmail.com.

## 11. Seguridad

- Sandbox de aplicacion y cifrado de disco del sistema operativo para datos locales.
- Comunicacion con Firebase, AdMob y RevenueCat via HTTPS/TLS.
- Sub-encargados con certificaciones internacionales (SOC 2, ISO 27001).

Ningun sistema es 100% seguro. En caso de incidente relevante, notificaremos a las autoridades competentes de cada pais afectado dentro de los plazos legales aplicables (ver `anexo-por-pais.md`).

## 12. Cookies e Identificadores

La Aplicacion no usa cookies web. Usa identificadores moviles: App Instance ID, Firebase Installation ID, Android Advertising ID, IDFA (iOS con ATT), Original App User ID (RevenueCat).

## 13. Cambios en esta Politica

Cambios materiales seran comunicados via banner in-app en la proxima apertura. Para paises con consentimiento previo expreso, cambios materiales requieren reaceptacion. Historial en [URL DEL HISTORIAL].

## 14. Contacto y Autoridades Supervisoras

**Contacto principal:** suportccapps@gmail.com

Ver tabla completa de autoridades por pais en `politica-privacidade-pt.md`, Seccion 14, o `anexo-por-pais.md`.

## 15. Ley Aplicable y Foro

Regida por las leyes de Brasil, sin perjuicio de los derechos irrenunciables de los titulares en cada pais latinoamericano.

**Foro:** Fortaleza/CE, Brasil. Consumidores en otros paises mantienen derecho al foro de su propio domicilio conforme ley consumerista local.

---

*Aviso: este documento es un modelo y no reemplaza asesoramiento legal individualizado. Para lanzamiento comercial en cada pais LATAM, se recomienda revision local especifica.*
