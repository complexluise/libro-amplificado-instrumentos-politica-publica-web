# Sistema de diseño del Estado del arte

Este sitio es dos cosas a la vez: un **documento de investigación para leer largo** y un **explorador de datos**
(la red de acoplamiento y el catálogo). Lo usan el equipo de investigación, funcionarios y comunidades en
Colombia. Es hermano del sitio del laboratorio de cocreación (grafito y papel, acento índigo, Space Grotesk):
comparte su identidad y la afina para la lectura.

Todos los valores viven como propiedades CSS en `src/app.css` (`:root`). Los componentes no inventan colores,
tamaños ni tiempos: usan esos tokens.

## Principios

1. **Primero se lee.** El cuerpo del documento usa una serif de lectura con medida de ~68 caracteres e
   interlineado amplio. La interfaz se retira: sans del sistema, tamaños pequeños, grises con contraste AA.
2. **El color de corriente es información, no adorno.** Las ocho corrientes tienen un color fijo que aparece
   igual en la portada (franja), el índice, los encabezados 4.x, los chips, los filtros, la leyenda y la red.
   Ningún otro elemento usa esos colores. El color nunca va solo: siempre lo acompaña el número de sección y
   el nombre.
3. **Lo que escribió una máquina se ve distinto.** Las fichas generadas por un modelo de lenguaje y el aviso de
   autoría usan el tratamiento «salida de un modelo»: fondo gris frío, borde punteado, sello en monoespaciada.
   Nadie debería confundirlas con texto revisado por el equipo.
4. **Lenguaje claro.** Rótulos que dicen qué hace cada cosa («Ver en la red», «Mostrar todo el resumen»), en
   español, en minúscula de oración. Los estados de error dicen qué pasó y qué hacer.
5. **Accesible por construcción.** WCAG 2.2 AA: texto ≥ 4,5:1, contornos de controles ≥ 3:1, foco visible
   con el mismo anillo índigo en todo el sitio, objetivos táctiles ≥ 24 px (44 px en la navegación principal),
   operable con teclado, `prefers-reduced-motion` respetado, sin desplazamiento horizontal desde 390 px.

## Firma visual

**La franja de las ocho corrientes.** Ocho barras finas en el orden fijo 4.1 → 4.8. Aparece como marca en la
cabecera, como gráfico de parte-todo en la portada (trabajos de la red por corriente, con leyenda directa y
cifras), como barra de color sobre cada encabezado de sección 4.x del documento y como puntos en el índice.
Es el hilo que une el documento con la red: el mismo color dice «esta es la corriente 4.5» en todas partes.

## Color

### Superficies y tinta

| Token | Valor | Uso |
|---|---|---|
| `--papel` | `#ffffff` | superficie de lectura, paneles, tarjetas |
| `--fondo` | `#f5f5f3` | fondo de la aplicación, panel izquierdo |
| `--hundido` | `#eef0ec` | campos, código, hover de filas |
| `--maquina` | `#f3f4f8` | salidas de un modelo (fichas, aviso de autoría) |
| `--lienzo` | `#fbfbfa` | borde del degradado del lienzo de la red |
| `--tinta` | `#23262e` | texto principal |
| `--tinta-suave` | `#575d6b` | texto secundario, rótulos, metadatos |
| `--borde` | `#e1e2e6` | divisores decorativos |
| `--borde-control` | `#868b97` | contorno de campos, casillas, sección «máquina» |

### Acento (índigo del laboratorio)

| Token | Valor | Uso |
|---|---|---|
| `--acento` | `#4f46e5` | enlaces, citas, foco, botón primario, aristas del foco en la red |
| `--acento-fuerte` | `#3730a3` | hover, texto sobre `--acento-suave`, elemento activo |
| `--acento-suave` | `#eceafd` | fondo de seleccionado (cita activa, índice, pestaña) |
| `--acento-tenue` | `#f6f5fe` | hover de citas |

### Estados (cajas del documento y avisos)

Siempre con rótulo e ícono, nunca solo color.

| Estado | Acento | Texto | Fondo | Borde | Glifo |
|---|---|---|---|---|---|
| Nota | `#4f46e5` | `#3730a3` | `#f3f2fe` | `#d6d3fa` | *i* |
| Conexión propuesta | `#b45309` | `#8a3f06` | `#fff8eb` | `#f3d9a6` | ↔ |
| Advertencia | `#b91c1c` | `#991b1b` | `#fdf0f0` | `#f2c4c4` | ! |
| Error (texto) | — | `#9b1c1c` | papel | — | ! en círculo |

### Corrientes (paleta fija — no cambiar)

Validada para WCAG 1.4.11 (≥ 3:1 sobre papel) y daltonismo (separación CVD ΔE ≥ 8 entre vecinas, verificada con
el validador de la skill *dataviz*). Se usa tal cual en todo el sitio; la fuente de verdad del dato es la tabla
`corrientes.color`, y los tokens `--c-4-1` … `--c-4-8` repiten esos valores para CSS.

| Sección | Corriente | Color | Contraste sobre papel |
|---|---|---|---|
| 4.1 | Redes de política | `#1f5fa8` | 6,4:1 |
| 4.2 | Capacidad estatal | `#c2410c` | 5,2:1 |
| 4.3 | Cambio institucional gradual | `#00799c` | 5,0:1 |
| 4.4 | Instrumentos y combinaciones | `#9a6700` | 4,9:1 |
| 4.5 | Texto como dato y modelos de lenguaje | `#b4236b` | 6,2:1 |
| 4.6 | Herramientas formales de redes | `#3f7d20` | 5,0:1 |
| 4.7 | Coproducción e IAP | `#6d3fc4` | 6,7:1 |
| 4.8 | Transiciones y continuidad | `#b42323` | 6,6:1 |
| — | Sin corriente | `#b3b3b3` | marca de dato con rótulo, no texto |

Regla: el color de corriente pinta **marcas** (puntos, barras, bordes de chip). El **texto** al lado va en
`--tinta` o `--tinta-suave`.

### Pares de texto verificados (≥ 4,5:1)

| Texto / fondo | Contraste |
|---|---|
| tinta / papel · fondo · hundido · máquina | 15,1 · 13,9 · 13,2 · 13,8 |
| tinta-suave / papel · fondo · hundido · máquina | 6,6 · 6,0 · 5,8 · 6,0 |
| acento / papel · fondo · acento-tenue | 6,3 · 5,8 · 5,8 |
| acento-fuerte / papel · acento-suave | 9,9 · 8,4 |
| blanco / acento · acento-fuerte (botón primario, tarjeta principal) | 6,3 · 9,9 |
| papel / tinta (tooltip, sello «Salida de un modelo») | 15,1 |
| nota-texto / nota-fondo | 9,0 |
| conexión-texto / conexión-fondo | 7,1 |
| advertencia-texto / advertencia-fondo | 7,5 |
| error / papel | 8,2 |
| borde-control / papel · fondo (no texto, 1.4.11 ≥ 3:1) | 3,4 · 3,1 |

## Tipografía

| Rol | Fuente | Por qué |
|---|---|---|
| Lectura (cuerpo del documento, resumen, abstracts) | **Literata** (variable, eje óptico; `@fontsource-variable/literata`) | Diseñada para lectura larga en pantalla (Google Play Libros); tamaño óptico automático, buena cursiva, diacríticos del español completos. Da al documento voz de texto académico sin caer en la serif de periódico. |
| Display (títulos, encabezados h1–h4, nombres de panel, tarjetas) | **Space Grotesk** (variable) | Herencia del laboratorio. Usada con contención: solo títulos y rótulos. |
| Datos (cifras, ids de búsqueda, años, sello de máquina, números de sección) | **JetBrains Mono** (variable) | Cifras tabulares y legibles; marca lo que es dato o salida de máquina. |
| Interfaz (paneles, filtros, botones, tablas) | `system-ui` | Rápida, nítida en tamaños pequeños, igual que el laboratorio. |

### Escala modular (razón 1,2 sobre 16 px)

| Token | Tamaño | Uso |
|---|---|---|
| `--t-0` | 12 px | rótulos en mayúsculas, insignias, metadatos |
| `--t-1` | 13,5 px | interfaz densa: paneles, filtros, índice, tablas, pies de figura |
| `--t-2` | 16 px | interfaz base, texto de cajas |
| `--t-lectura` | 18 px | cuerpo del documento (17 px en móvil) |
| `--t-3` | 19 px | h4, títulos de tarjeta y del trabajo en el panel |
| `--t-4` | 23 px | h3, títulos de guía |
| `--t-5` | 28 px | h2 |
| `--t-6` | 33 px | h1 (mínimo) |
| `--t-7`, `--t-8` | 40 · 48 px | h1 del documento y de la portada (fluido con `clamp`) |

Lectura: medida `--medida: 68ch`, interlineado 1,7 (1,65 en móvil), cifras de estilo antiguo en el texto
corrido, `text-wrap: balance` en encabezados. Jerarquía: h2 con filete superior en tinta; h3 de corriente con
barra de su color; h4 en display seminegrita.

## Espaciado, radios, elevación

- **Espaciado (base 4):** `--e-1` 4 · `--e-2` 8 · `--e-3` 12 · `--e-4` 16 · `--e-5` 24 · `--e-6` 32 ·
  `--e-7` 48 · `--e-8` 64.
- **Radios:** `--r-s` 6 (filas, código, botones pequeños) · `--r-m` 10 (botones, campos, cajas) ·
  `--r-l` 14 (tarjetas, hoja inferior) · `--r-pastilla` (chips, insignias, buscador).
- **Elevación:** `--sombra-1` (tarjetas en reposo) · `--sombra-2` (hover, controles flotantes sobre la red) ·
  `--sombra-3` (desplegables: resultados de búsqueda). Los paneles no llevan sombra: se separan con filetes.

## Movimiento

`--dur-rapida` 120 ms (hover, color) · `--dur-media` 220 ms (flechas, chevrones, elevación) ·
`--curva` `cubic-bezier(.2,.7,.2,1)`. Animaciones solo donde informan: el encuadre de la red al enfocar un
nodo y los indicadores de carga. Con `prefers-reduced-motion: reduce` todo se vuelve instantáneo (incluido el
encuadre animado de la red).

## Componentes

- **Botones** (`.btn`): contorno índigo por defecto; `.btn-primario` relleno; `.btn-fantasma` sin borde (cerrar,
  plegar); `.btn-icono` cuadrado de 44 px. `.enlace-btn` para acciones en línea con aspecto de enlace.
- **Chip de corriente** (`.chip-corriente` + `--c`): pastilla con punto del color, fondo al 9 % del color y
  borde al 55 %; texto en tinta. Enlaza a la sección del documento.
- **Insignias** (`.insignia`, `.insignia-fuerte`): estado neutro del trabajo (en la red, en la muestra,
  citado). La fuerte lleva borde en tinta.
- **Cajas del documento:** Nota / Conexión propuesta / Advertencia. Borde izquierdo de 4 px en el color del
  estado, fondo claro, rótulo en mayúsculas con glifo en círculo.
- **Tablas:** sans de interfaz, sin rejilla vertical, encabezado en mayúsculas con filete de 2 px en tinta,
  primera columna seminegrita, desplazamiento horizontal propio en pantallas angostas.
- **Figuras:** imagen en marco de papel con borde y radio; pie en sans `--t-1` con filete izquierdo.
  Diagramas mermaid con el tema `base` alimentado por los tokens (índigo tenue, tinta, filetes).
- **Citas en el texto:** índigo con subrayado punteado (discretas); hover con subrayado sólido y fondo tenue;
  activa con fondo `--acento-suave`, subrayado de 2 px y `aria-current`. El ancho de la cita no cambia entre
  estados (no se usa negrita) para no mover el texto.
- **Panel lateral:** rótulo «Trabajo» + cerrar; chips; título en display; autores; año e idioma en mono;
  secciones separadas por filete con rótulo en mayúsculas. La ficha del modelo va en su caja de «máquina» con
  sello «Salida de un modelo», título y aviso. Vecinos con barra proporcional al peso de acople.
- **Tarjetas** (portada): la principal en índigo relleno; las otras en papel con flecha que avanza en hover.
- **Campos de filtro:** casillas nativas con `accent-color`, filas de 32 px con hover; años en `.campo` mono;
  deslizador con su valor en una pastilla.
- **Tooltip** (red): fondo tinta, texto papel, `--t-0`.
- **Estados:** `.estado-carga` (anillo giratorio índigo + texto), `.estado-error` (círculo «!» + texto en
  `--error`), vacío como texto `--tinta-suave` que dice qué falta.
- **Disposición:** escritorio con tres columnas; el panel izquierdo se pliega a un **riel** de 52 px con el
  botón vertical («» Índice» / «» Filtros»), que solo existe cuando el panel está plegado. Móvil (≤ 860 px):
  hoja inferior con dos botones en el asa (panel izquierdo y panel derecho).

## Red (lienzo)

- Fondo: degradado radial de papel a `--lienzo`, para que el centro denso respire.
- Nodos con el color de su corriente; los citados con anillo de 1,4 px en tinta.
- Aristas en `--arista` (`#b9bdc7`) con opacidad por peso; con foco, el resto baja a 0,12 y las aristas del
  vecindario van en `--acento`.
- Rótulos de corriente (zoom bajo) en pastilla de papel con borde y punto del color; etiquetas de trabajos con
  halo de papel de 4 px. Anillo de foco/hover con halo de papel debajo para leerse sobre cualquier color.
- Leyenda plegable sobre el lienzo (colores, sin corriente, citado) y controles de zoom con la misma elevación.

## Modo oscuro

No se implementa: el documento largo y las figuras PNG (fondo blanco) no quedarían impecables. Si se hace en el
futuro, la paleta de corrientes debe revalidarse contra la superficie oscura.
