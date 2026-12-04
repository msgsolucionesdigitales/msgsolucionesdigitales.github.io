# Pruebas automáticas de los formularios

Hechas con [Playwright](https://playwright.dev). Recorren el sitio como lo haría una persona, en tamaño compu y en tamaño celular.
No envían nada de verdad: en lugar de abrir WhatsApp o el correo, revisan que el mensaje armado tenga los datos correctos.

## Cómo correrlas

```bash
npm install
npx playwright install chromium   # solo la primera vez
npm run build                      # compila el sitio
npm run pruebas                    # corre las 25 pruebas en compu y en celular (50 en total)
npm run pruebas:ver                # lo mismo, viendo el navegador
npm run pruebas:informe            # abre el informe con el detalle y las capturas de lo que falló
```

Contra el sitio publicado:

```bash
SITIO=https://msgsolucionesdigitales.github.io npm run pruebas
```

## Qué se prueba

### Presupuesto (`presupuesto.spec.ts`)
| Caso | Qué verifica |
|---|---|
| PR-01 | Arranca en el paso 1, con el resumen vacío y «Anterior» apagado |
| PR-02 | «Siguiente» y «Anterior» recorren los tres pasos; en el último aparece «Ver el resumen» |
| PR-03 | Al cambiar de paso la pantalla queda en el presupuesto (no salta a los combos) |
| PR-04 | Sumar un servicio lo muestra en el resumen y en la barra del total |
| PR-05 | Sumar dos servicios suma los dos importes |
| PR-06 | Volver a tocar un servicio lo quita |
| PR-07 | «Ver» abre solo el resumen en una ventana y se cierra |
| PR-08 | El pedido por WhatsApp y por e-mail lleva lo elegido y va a los datos de MSG |
| PR-09 | Sumar un equipo lo agrega al resumen |
| PR-10 | Los combos están en la página |

### Botón de arrepentimiento (`arrepentimiento.spec.ts`)
| Caso | Qué verifica |
|---|---|
| AR-01 | Se abre desde el pie y se cierra con la X y con Escape |
| AR-02 | Tiene «Me arrepentí» y «Dar de baja», cada una con su texto |
| AR-03 | Sin los datos obligatorios, los botones de envío están apagados |
| AR-04 | Avisa cuando el e-mail está mal escrito y deja de avisar al corregirlo |
| AR-05 | La lista de servicios se abre hacia abajo y deja elegir |
| AR-06 | La fecha solo admite desde el 1/1/2026 hasta hoy |
| AR-07 | Con todo completo, el mensaje lleva nombre, e-mail, servicio, fecha y la cita de la Ley 24.240 |

### Contacto (`contacto.spec.ts`)
| Caso | Qué verifica |
|---|---|
| CT-01 | Arranca vacío, sin mensaje escrito de antemano |
| CT-02 | Sin completar nada, avisa qué falta y no envía |
| CT-03 | Rechaza un e-mail o celular mal escrito |
| CT-04 | Al corregir un campo, su aviso desaparece |
| CT-05 | Elegir un tema escribe el mensaje solo, y se puede cambiar |
| CT-06 | Con datos válidos abre WhatsApp con nombre, contacto y consulta |
| CT-07 | Acepta un celular en lugar del e-mail |
| CT-08 | Los canales directos apuntan a WhatsApp, e-mail, Instagram y LinkedIn de MSG |
