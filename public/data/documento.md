

## Resumen

Este documento revisa ocho literaturas para responder una pregunta: ¿alguien ya leyó los informes de empalme como un mapa de instrumentos de política pública? La respuesta es no, según la literatura indexada. Las piezas existen por separado. Hay redes de instrumentos extraídas de textos oficiales en China, y hay una tesis colombiana que procesa Planes Nacionales de Desarrollo con modelos de lenguaje. Nadie las ha unido con el informe de empalme ni con la validación de funcionarios y comunidades. Esa combinación es el aporte posible del laboratorio.

> [!NOTE]
> **Cómo se produjo este texto.** El equipo del laboratorio definió la pregunta, diseñó las búsquedas y aprobó cada paso. Un modelo de lenguaje (Claude Opus 5.5, de Anthropic) generó el borrador a partir de los resúmenes (*abstracts*) de 288 trabajos académicos. **Nadie ha leído todavía esos trabajos en el original.** Toda afirmación sobre un trabajo está, por tanto, pendiente de cotejo con su texto completo. Las ideas que conectan esta literatura con el proyecto no son de los autores citados: están marcadas como «conexión propuesta». El detalle está al final, en «Autoría y uso de inteligencia artificial».

El mapa del laboratorio puede consultarse en https://complexluise.github.io/laboratorio-cocreacion-empalme-colombia/#/red.

## Mapa de lectura

| Sección | Pregunta que responde |
|---|---|
| 1. La propuesta | ¿Qué quiere hacer el laboratorio y qué necesita saber? |
| 2. Cómo se buscó | ¿De dónde salen los trabajos revisados y qué se perdió en el camino? |
| 3. La forma del campo | ¿Cómo se agrupa la literatura y qué pone en el centro de sus redes? |
| 4. Las ocho corrientes | ¿Qué dice cada literatura y qué aporta a la pregunta? |
| 5. Lo que dicen juntas | ¿Qué se repite, qué aporta una sola, qué aparece al cruzarlas y dónde chocan? |
| 6. Lo que queda abierto | ¿Dónde está el hueco y qué tan grande es? |
| 7. Límites | ¿Qué no puede afirmar este documento? |
| 8. Próximos pasos | ¿Qué conviene hacer ahora? |

## 1. La propuesta: leer el informe de empalme como un mapa

### Un documento que nadie lee como dato

Cada cuatro años, cuando cambia el gobierno nacional o local en Colombia, el gobierno anterior entrega un informe de empalme al posterior. Ese informe lista programas, planes, normas, fondos y compromisos en curso. Suele leerse como un trámite. El laboratorio propone leerlo como un dato: una fotografía, gobierno por gobierno, de las herramientas con las que actúa el Estado.

### La idea en cuatro piezas

Un instrumento de política pública es una herramienta concreta con la que el Estado actúa: una ley, un fondo, un programa, un plan. La tradición que lo estudia viene de Hood (1983), con *The Tools of Government*, y de Lascoumes y Le Galès (2004), con su sociología de los instrumentos de acción pública. Sobre esa idea, el laboratorio propone un mapa con cuatro piezas:

1. **Nodos.** Cada instrumento es un punto del mapa.
2. **Aristas.** Las relaciones entre instrumentos son las líneas: un fondo *financia* un programa, una ley *habilita* un plan, un programa *depende de* otro.
3. **Capas.** Cada gobierno es una capa en el tiempo.
4. **Unión entre capas.** El informe de empalme es el punto donde una capa se une con la siguiente.

Un modelo de lenguaje extraería los instrumentos y sus relaciones del texto de los informes. Después, funcionarios y comunidades validarían el resultado.

![Diagrama 1](figuras/diagrama-1.svg)

*Figura 1. La propuesta del laboratorio. Cada recuadro es un instrumento; cada línea, una relación con nombre. El ejemplo es ilustrativo: en el gobierno posterior el Programa B ya no aparece declarado y surge un programa nuevo. Fuente: elaboración del equipo.*

### Ocho preguntas para la literatura

Para saber si la propuesta tiene sentido, y si es nueva, el mapeo buscó respuestas a ocho sub-preguntas. Cada corriente de la sección 4 cierra diciendo cuáles responde.

| | Sub-pregunta |
|---|---|
| **P1** | ¿El instrumento es una unidad de análisis aceptada? |
| **P2** | ¿Hay teoría para las relaciones entre instrumentos? |
| **P3** | ¿Cómo leer el cambio entre gobiernos? |
| **P4** | ¿Qué herramientas formales sirven: redes de varias capas, matrices, anidamiento? |
| **P5** | ¿Se puede extraer con fiabilidad desde texto de gobierno? |
| **P6** | ¿Cómo validar con participación y reflexividad? |
| **P7** | ¿Mide esto la capacidad del Estado? |
| **P8** | ¿Alguien ha tratado el informe de empalme, o la transición de gobierno, como corpus u objeto? |

La hipótesis de partida del equipo es doble. Las redes de política que existen ponen **actores** en sus nodos, no instrumentos. Y el cruce que propone el laboratorio está casi vacío.

## 2. Cómo se buscó

### De una pregunta a 288 resúmenes

La búsqueda se hizo en OpenAlex, un catálogo abierto de más de 250 millones de trabajos académicos. El equipo diseñó 52 ecuaciones de búsqueda en ocho bloques. Tres bloques buscan los campos de base, sus cruces y la frontera de la propuesta. Cinco bloques buscan **vacíos a propósito**: trabajos en español, portugués y francés, autores con afiliación en África y autores con afiliación en Colombia. Las ecuaciones se probaron y se corrigieron tres veces antes de usarlas.

![Diagrama 2](figuras/diagrama-2.svg)

*Figura 2. Del diseño de la búsqueda al borrador. Cada paso indica quién lo hizo: el equipo, un programa determinista o un modelo de lenguaje. Las fichas y los borradores son salidas del modelo.*

Con los 16.414 trabajos se construyó una red. Dos trabajos quedan unidos si citan al menos dos referencias en común. Esa técnica se llama acoplamiento bibliográfico: agrupa trabajos que se apoyan en las mismas lecturas. Un programa dividió la red en 19 comunidades con el algoritmo de Leiden. La división es sólida: se repite casi igual en corridas distintas y se aleja mucho de lo que daría una red al azar. El equipo agrupó esas comunidades en las ocho corrientes de la sección 4.

De cada comunidad se tomó una muestra con trabajos centrales, intermedios y periféricos. El objetivo era ver el núcleo de cada corriente y también sus bordes. Un modelo de lenguaje (Claude Sonnet 5.5, de Anthropic) generó una ficha de cada resumen y marcó los trabajos que no tenían que ver con la pregunta. Quedaron 204 trabajos útiles.

### Lo que la red no ve

![Figura 3](figuras/f5_hueco_indexacion.png)

*Figura 3. Porcentaje de trabajos de cada bloque de búsqueda que tiene referencias conectadas a la red. Gris: búsquedas temáticas, sobre todo en inglés. Negro: búsquedas dirigidas a vacíos. Debajo de cada barra, el número de trabajos del bloque.*

La Figura 3 muestra el primer hallazgo del mapeo, y es un problema. La mitad de los trabajos temáticos en inglés entra a la red. Solo uno de cada diez trabajos en español entra. La razón no es que esa literatura no exista: el catálogo registra 4.560 trabajos del bloque en español. La razón es que el catálogo casi no registra sus referencias. Sin referencias, un trabajo no puede unirse a otro.

Un mapa de la literatura basado en citas, por tanto, deja fuera a casi toda América Latina. Para no repetir ese sesgo, la muestra incluyó 71 trabajos de fuera de la red, elegidos por familia temática: empalme, continuidad de las políticas, instrumentos, capacidad estatal, planes de desarrollo, cambio institucional y Colombia.

## 3. La forma del campo

### Ocho corrientes que casi no se citan entre sí

![Figura 4](figuras/f1_mapa_red.png)

*Figura 4. Red de acoplamiento bibliográfico: cada punto es un trabajo y cada color, una corriente. Los trabajos cercanos comparten referencias. Las líneas guía unen cada nombre con el centro de su corriente. Gris: comunidades pequeñas o sin asignar.*

La Figura 4 muestra tres cosas. Primero, un centro de gobernanza donde se solapan las redes de política (sección 4.1), la capacidad estatal (4.2), el cambio institucional gradual (4.3) y los instrumentos (4.4). Segundo, dos periferias técnicas que tocan poco ese centro: las herramientas formales de redes (4.6) y el texto como dato con modelos de lenguaje (4.5). Tercero, una ausencia: la literatura sobre transiciones de gobierno (4.8) casi no aparece, porque sus trabajos no tienen referencias indexadas.

La propuesta del laboratorio necesita unir justo esas zonas: el centro, las dos periferias y la corriente invisible.

### Corrientes nuevas y corrientes viejas

![Figura 5](figuras/f2_evolucion.png)

*Figura 5. Trabajos de la red publicados cada año, por corriente, entre 1990 y 2026. La escala vertical cambia en cada panel. En la esquina, el total de trabajos de la corriente en la red.*

Las redes de política tienen una base estable desde los años noventa. El texto como dato con modelos de lenguaje casi no existía antes de 2020 y crece rápido. El cambio institucional gradual sigue activo: más de la mitad de sus trabajos en el catálogo es de 2022 en adelante.

### Actores en el centro

![Figura 6](figuras/f3_unidad_analisis.png)

*Figura 6. Porcentaje de trabajos útiles de cada corriente cuya unidad de análisis es el actor (círculo blanco) o el instrumento (círculo negro). La unidad de cada trabajo la asignó el modelo de lenguaje al generar su ficha; el equipo no la ha verificado.*

La Figura 6 pone a prueba la hipótesis del equipo con el contenido de los resúmenes, no solo con conteos. En las redes de política, tres de cada cuatro trabajos ponen al actor como unidad. Solo uno de cada veinte pone al instrumento. El instrumento es la unidad principal en una sola corriente, la de instrumentos y combinaciones (sección 4.4), y aun allí no llega a la mitad. La hipótesis se sostiene: quien estudia redes de política estudia personas y organizaciones; quien estudia instrumentos rara vez los conecta en red.

## 4. Las ocho corrientes

Cada corriente se presenta igual: un hecho que llama la atención, qué estudia, por qué piensa así, cómo se usa, qué se discute y qué aporta a las ocho sub-preguntas. Al final de cada una, una frase resume lo esencial.

### 4.1 Redes de política (centradas en actores)

#### Documentos de gobierno, nodos de personas

En 2026, un equipo construyó una red de política a partir de documentos oficiales sobre la reforma que restringió las clases particulares fuera de la escuela en China. El caso fue el distrito de Haidian, en Pekín. La fuente era textual, igual que la del laboratorio. Sin embargo, los nodos de esa red no eran las medidas descritas en los documentos: eran los actores que las ejecutaban <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026)</a>. Esa elección resume esta corriente. Incluso cuando parte del texto de gobierno, la red de política pone a organizaciones y personas en el centro.

#### Qué es una red de política

Una red de política (*policy network*) es el conjunto de actores públicos y privados que intercambian recursos para formar e implementar políticas. En una red, cada actor es un nodo y cada relación entre actores es una arista. <a class="cita" data-ids="doi:8c077d7b80d03211" href="#/documento?p=doi:8c077d7b80d03211">Klijn y Koppenjan (2000)</a> formulan la idea central: en una red, el gobierno no es un actor dominante que impone su voluntad a los demás. Por eso, gestionar lo público consiste en arreglar y facilitar la interacción entre actores. Según estos autores, el gobierno sigue siendo el mejor candidato para gestionar la red, por sus recursos y su legitimidad como representante del interés común.

En portugués, <a class="cita" data-ids="doi:68e08dac09a51408" href="#/documento?p=doi:68e08dac09a51408">Schneider (2006)</a> presenta las redes de política como una nueva forma de gobernanza política. Discute qué implica esa forma para las teorías del Estado y de la democracia.

#### Por qué piensa en actores

Esta literatura nació para explicar cómo se negocian las políticas. Su pregunta es quién influye, con quién y con qué recursos. De ahí salen sus tres ideas centrales:

- **La influencia depende de la posición en la red.** Un actor bien conectado puede mediar entre otros. Ese papel se llama intermediario (*broker*): el actor que une a grupos que no se hablan entre sí.
- **Los actores se agrupan por creencias.** El Marco de Coaliciones Promotoras (*Advocacy Coalition Framework*, ACF) propone una teoría causal del proceso de política. Es una alternativa al modelo de etapas. Una revisión de seis estudios de caso en Canadá y Estados Unidos lo respaldó en general, aunque sugirió varias revisiones <a class="cita" data-ids="doi:633533f697f093a3" href="#/documento?p=doi:633533f697f093a3">(Jenkins‐Smith y Sabatier, 1994)</a>.
- **La red explica resultados, pero con dificultad.** La crítica más fuerte es que el enfoque describe bien y explica poco. También se le reprocha que sus criterios de evaluación sean vagos <a class="cita" data-ids="doi:8c077d7b80d03211" href="#/documento?p=doi:8c077d7b80d03211">(Klijn y Koppenjan, 2000)</a>.

#### Cómo se usa

Cuatro casos muestran el rango de usos:

| Caso | País y sector | Método | Resultado |
|---|---|---|---|
| <a class="cita" data-ids="doi:6901134c49b11d23" href="#/documento?p=doi:6901134c49b11d23">Varone et al. (2018)</a> | Suiza, administración pública | Análisis formal de redes sociales | La administración gana influencia cuando actúa como intermediaria, facilitadora o coproductora, no desde la jerarquía. |
| <a class="cita" data-ids="doi:5b51ec664f447607" href="#/documento?p=doi:5b51ec664f447607">Weare et al. (2014)</a> | Los Ángeles, vivienda | Estudio de caso con teoría cultural | Las diferencias culturales entre organizaciones pueden impedir colaborar, aun con metas compartidas. |
| <a class="cita" data-ids="doi:d70e872afc9c111b" href="#/documento?p=doi:d70e872afc9c111b">Mockshell y B (2020)</a> | Senegal, agricultura | ACF y análisis narrativo sobre entrevistas codificadas | Dos coaliciones opuestas sobre los subsidios a insumos; una cuenta historias directas y la otra, sobre todo, críticas. |
| <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">Villadsen et al. (2026)</a> | China, educación | Red multiplex desde documentos de política | La red del proceso es jerárquica; la red del tema, más dispersa. |

Una red multiplex (*multiplex network*) es una red en la que los mismos nodos se conectan por varios tipos de relación a la vez. En el caso chino, los mismos actores forman una red jerárquica en un tipo de relación y otra más horizontal en el otro <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026)</a>.

#### Lo que se discute dentro de la corriente

La corriente no es homogénea. <a class="cita" data-ids="doi:35722177f7217aa4" href="#/documento?p=doi:35722177f7217aa4">Daugbjerg y Fawcett (2012)</a> distinguen dos escuelas. La escuela de gobernanza en red pregunta si las redes cambian la relación entre Estado y sociedad. La escuela de análisis de redes de política estudia cómo la intermediación de intereses afecta las decisiones. Según estos autores, combinarlas es difícil porque descansan en epistemologías distintas: positivista, interpretativista y realista crítica. Proponen una tipología que cruza la coordinación vertical (Estado–sociedad) con la horizontal (integración de intereses). Evalúan cada arreglo por su legitimidad de entrada y de salida.

Otra discusión es cómo se comportan las redes dentro de jerarquías. El caso de Haidian muestra que red y jerarquía conviven, y que el resultado depende del tipo de relación observado <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026)</a>.

#### La periferia latinoamericana: Brasil y Colombia

Los trabajos en portugués y español aportan algo que no aparece en los trabajos en inglés: el contexto de poder propio de cada país.

En Brasil, <a class="cita" data-ids="doi:ed43eea8ff51e70e" href="#/documento?p=doi:ed43eea8ff51e70e">Vieira y Goulart (2020)</a> proponen un modelo de análisis de redes que incorpora el federalismo y el presidencialismo de coalición. Argumentan que la administración pública suele dejar de lado esas relaciones de poder. <a class="cita" data-ids="doi:625f11e585f70044" href="#/documento?p=doi:625f11e585f70044">Procopiuck (2015)</a> propone usar la teoría de la práctica de Bourdieu (*habitus*, capital y campo) para reforzar el análisis de redes y de gobernanza multinivel. <a class="cita" data-ids="doi:c7ebfbba6aba9a9e" href="#/documento?p=doi:c7ebfbba6aba9a9e">Freitas et al. (2023)</a> ofrecen un modelo tecnopolítico desde la sociología de la acción pública. Ese modelo evalúa las innovaciones democráticas por sus efectos «bajo la forma de instrumentos de acción pública».

El trabajo brasileño más cercano al laboratorio es el de <a class="cita" data-ids="doi:a68e3246d4fc5aaa" href="#/documento?p=doi:a68e3246d4fc5aaa">Araujo (2017)</a>. Estudia los gobiernos de coalición de Brasil entre 1995–2014. Combina análisis de redes con técnicas de texto: un algoritmo bayesiano derivado del modelo de tópicos LDA (*Latent Dirichlet Allocation*). Ese algoritmo asigna temas a los Requerimientos de Información que los partidos dirigen a los ministerios. El resultado: cuando los ministerios se reparten entre partidos con preferencias distintas, los partidos usan más esos requerimientos para vigilarse. Los partidos con los ministerios de mayor presupuesto son los más centrales en la red de control mutuo.

En Colombia, la corriente aparece sobre todo en gobernanza territorial y ambiental:

- **Bogotá.** <a class="cita" data-ids="doi:9e20221ff86c053b" href="#/documento?p=doi:9e20221ff86c053b">Calderón Ramírez y Frey (2022)</a> aplican análisis de redes sociales (ARS) al Sistema Distrital de Gestión de Riesgos y Cambio Climático. Concluyen que los arreglos institucionales y la voluntad política de cooperar influyen en la resiliencia urbana.
- **Cuenca del río Meléndez.** <a class="cita" data-ids="doi:4db8b3c0dd14b2df" href="#/documento?p=doi:4db8b3c0dd14b2df">Trujillo Osorio et al. (2023)</a> identifican a los actores del agua con una metodología participativa. Con esa información construyen una matriz relacional y calculan métricas de centralidad.
- **García Rovira (Santander).** <a class="cita" data-ids="doi:c9928834965dac81" href="#/documento?p=doi:c9928834965dac81">Mesa Salamanca et al. (2024)</a> encuentran que las entidades técnicas municipales tienen poca influencia en la red de planificación. Pese a la descentralización, la planeación sigue una lógica de arriba hacia abajo. Contrastan los datos primarios con documentos secundarios y entrevistas.
- **Amacayacu (Amazonas).** <a class="cita" data-ids="doi:0aae5bd6da3fdb8b" href="#/documento?p=doi:0aae5bd6da3fdb8b">Alejo Monroy (2020)</a> combina ARS con herramientas participativas en torno a la palma *Astrocaryum chambira*. Encuentra que la confianza se ve limitada por reconfiguraciones del gobierno en la sociedad tradicional.

En México, <a class="cita" data-ids="doi:d855688ca1b507a3" href="#/documento?p=doi:d855688ca1b507a3">Cadena Inostroza et al. (2018)</a> usan el enfoque de redes de política con fuerte base documental y entrevistas en Ixtapan de la Sal. Encuentran asimetrías de poder entre los sectores público, social y privado.

> [!IMPORTANT]
> **Conexión propuesta.** Los trabajos colombianos ya hacen dos cosas que el laboratorio necesita: construir matrices relacionales y validarlas con participación. Lo que no hacen es poner instrumentos en los nodos. La matriz del río Meléndez o la red de García Rovira podrían reconstruirse con los planes y programas como nodos y los actores como atributos. Esa variante enlaza con las herramientas formales de la sección 4.6 y con la coproducción de la sección 4.7.

#### Qué aporta y qué no a nuestra pregunta

**P1 (instrumento como unidad).** La corriente confirma la hipótesis del laboratorio: en todos los trabajos con abstract, los nodos son actores. El instrumento aparece, a lo sumo, como objeto de disputa, por ejemplo los subsidios a insumos en Senegal <a class="cita" data-ids="doi:d70e872afc9c111b" href="#/documento?p=doi:d70e872afc9c111b">(Mockshell y B, 2020)</a>. Un estudio sobre 46 países de África subsahariana trata los instrumentos de financiación de la salud como variables, no como nodos de red <a class="cita" data-ids="doi:301665ab08546d92" href="#/documento?p=doi:301665ab08546d92">(Oteng-Abayie et al., 2023)</a>. La unidad de análisis «instrumento» viene de otra tradición (ver la sección 4.4).

**P2 (relaciones entre instrumentos).** No hay teoría aquí. Las aristas son intercambios, alianzas o control entre actores.

**P4 (herramientas formales).** Aporta métricas de centralidad, intermediación y la idea de multiplexidad <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026)</a>. Un trabajo cuyo resumen no está disponible, titulado *Centrality in Policy Network Drawings*, indica que la visualización de la centralidad tiene su propia línea <a class="cita" data-ids="doi:fb79628f9c7019be" href="#/documento?p=doi:fb79628f9c7019be">(Wagner et al., 1999)</a>.

**P5 (extracción desde texto).** Dos trabajos construyen redes desde documentos de gobierno: el chino, con documentos de política, y el brasileño, con requerimientos parlamentarios procesados con LDA <a class="cita" data-ids="doi:42b32a27e09c1edc;doi:a68e3246d4fc5aaa" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026; Araujo, 2017)</a>. Ninguno usa modelos de lenguaje ni extrae instrumentos.

> [!IMPORTANT]
> **Conexión propuesta.** El caso de Haidian es el precedente metodológico más cercano: mismo tipo de fuente, misma idea de red con varias capas de relación. La diferencia es el nodo. Una red multiplex de instrumentos podría distinguir aristas de financiación, habilitación y dependencia, como ese trabajo distingue redes de proceso y de tema.

**P8 (transición de gobierno).** Dos trabajos estadounidenses tocan la transición de 2008–2009 desde los actores. <a class="cita" data-ids="doi:e1fd3b8b43c00292" href="#/documento?p=doi:e1fd3b8b43c00292">Kumar (2013)</a> documenta que el traspaso en el Consejo de Seguridad Nacional combinó reuniones entre titulares y memorandos del equipo saliente sobre los asuntos vigentes. Esos memorandos son el equivalente funcional más cercano a un informe de empalme *(conexión propuesta)*. <a class="cita" data-ids="doi:4ede9633f7cb025b" href="#/documento?p=doi:4ede9633f7cb025b">Resh (2014)</a> muestra que la cooperación entre funcionarios de carrera y designados políticos es condicional. Un trabajo cuyo resumen no está disponible, titulado *Does the government agreement's grip on policy fade over time?*, sugiere estudiar la deriva de los acuerdos de gobierno en Bélgica <a class="cita" data-ids="doi:646a3e00baba67eb" href="#/documento?p=doi:646a3e00baba67eb">(Zicha et al., 2014)</a>. El puente natural es la sección 4.8.

**P3, P6 y P7.** La corriente aporta poco. La influencia de la administración <a class="cita" data-ids="doi:6901134c49b11d23" href="#/documento?p=doi:6901134c49b11d23">(Varone et al., 2018)</a> y la débil coordinación municipal <a class="cita" data-ids="doi:c9928834965dac81" href="#/documento?p=doi:c9928834965dac81">(Mesa Salamanca et al., 2024)</a> rozan la capacidad estatal (sección 4.2), pero no la miden.

#### En síntesis

Esta corriente ya construye redes desde documentos y las valida con comunidades, también en Colombia y Brasil; pero pone siempre actores en los nodos, y el cruce con instrumentos sigue vacío.

### 4.2 Capacidad estatal

#### Más reglas no es más Estado

Se esperaría que un Estado débil regule poco. La evidencia no lo confirma. Estados con baja capacidad promulgan muchas regulaciones, y la regulación puede funcionar como sustituto de funciones básicas como la policía <a class="cita" data-ids="doi:8829c8b6bd579e14" href="#/documento?p=doi:8829c8b6bd579e14">(Chowdhury, 2022)</a>. En Nigeria el diagnóstico es parecido: el país ha lanzado reformas del servicio civil, de gestión financiera y de transformación digital. Aun así, su puntaje en calidad de la administración pública es 2,5 en una escala de 1 a 6 <a class="cita" data-ids="doi:6415e80d8240d98e" href="#/documento?p=doi:6415e80d8240d98e">(Agboola, 2026)</a>. El problema, concluye ese trabajo, no es la falta de reformas, sino lograr que se institucionalicen.

Esta contradicción importa para el laboratorio. Si un informe de empalme lista cien instrumentos, eso no prueba que el Estado pueda ejecutarlos.

#### Qué estudia esta literatura

La capacidad estatal es la aptitud del Estado para convertir decisiones en resultados: recaudar, regular, prestar servicios y hacer cumplir la ley. Una definición operativa la describe como el conjunto de competencias, procesos y estructuras que los órganos públicos usan para cumplir sus objetivos <a class="cita" data-ids="doi:f424155d2b2fa13a" href="#/documento?p=doi:f424155d2b2fa13a">(Santos et al., 2023)</a>. Ese mismo trabajo la divide en subcapacidades: técnico-administrativa, político-relacional, coercitiva y legal.

El marco clásico es el de Michael Mann (1984). Mann distingue el poder despótico, la capacidad de las élites estatales de decidir sin negociar con la sociedad, del poder infraestructural (*infrastructural power*), la capacidad de penetrar el territorio y ejecutar decisiones. <a class="cita" data-ids="src:d9e2daa8a3803dbd" href="#/documento?p=src:d9e2daa8a3803dbd">Velásquez Ospina (2010)</a> aplica ese modelo a Colombia entre 2002 y 2009. En respuesta al conflicto armado y a un proceso de paz fallido, el Estado reorganizó su aparato militar para recuperar el monopolio de la fuerza, con apoyo de élites económicas, ideológicas y militares. El resultado fue paradójico: el poder despótico aumentó, el infraestructural se redujo y los pesos y contrapesos se debilitaron.

#### Por qué piensa así

Tres ideas sostienen esta corriente.

- **La capacidad es acumulada.** Las opciones de política, como regular mercados o fijar impuestos, están limitadas por inversiones pasadas en capacidad legal y fiscal <a class="cita" data-ids="doi:a5782f1725e50b2c" href="#/documento?p=doi:a5782f1725e50b2c">(Besley y Persson, 2007)</a>. Ese trabajo asocia la construcción de capacidad con la estabilidad política y con instituciones inclusivas.
- **La capacidad es un proceso, no un evento.** Requiere compromiso de mediano plazo, diagnóstico situado y aprendizaje iterativo, más que recetas universales <a class="cita" data-ids="doi:c739af14f1cb3e7c" href="#/documento?p=doi:c739af14f1cb3e7c">(Khan et al., 2025)</a>.
- **La capacidad es multidimensional, pero sus dimensiones van juntas.** <a class="cita" data-ids="doi:5bc4d586100e93b6" href="#/documento?p=doi:5bc4d586100e93b6">Hanson y Sigman (2021)</a> identifican tres dimensiones centrales que se refuerzan entre sí y las estiman como una variable latente, es decir, un rasgo que no se observa directamente y se infiere de varios indicadores.

#### Cómo se mide

La pregunta de medición es el centro del debate. Los trabajos usan estrategias muy distintas:

| Estrategia | Ejemplo | Qué observa |
|---|---|---|
| Variable latente comparada | <a class="cita" data-ids="doi:5bc4d586100e93b6" href="#/documento?p=doi:5bc4d586100e93b6">(Hanson y Sigman, 2021)</a> | Indicadores nacionales combinados con análisis bayesiano |
| Perfil de la burocracia | <a class="cita" data-ids="doi:73a9ce437986e03a" href="#/documento?p=doi:73a9ce437986e03a">(Marenco, 2017)</a> | Proporción de funcionarios de carrera con estudios superiores en 5.500 municipios brasileños |
| Índices de gestión | <a class="cita" data-ids="src:21a2b193776cf8b4" href="#/documento?p=src:21a2b193776cf8b4">(Araujo, 2006)</a> | Indicadores de capacidad burocrática de los estados brasileños |
| Calidad de la norma frente a recursos | <a class="cita" data-ids="doi:a4ee34c74e9a91b2" href="#/documento?p=doi:a4ee34c74e9a91b2">(Martínez Espinoza, 2026)</a> | Índice de idoneidad normativa contrastado con capacidades fiscales y administrativas en Chiapas |
| Evaluación externa | <a class="cita" data-ids="doi:6415e80d8240d98e" href="#/documento?p=doi:6415e80d8240d98e">(Agboola, 2026)</a> | Puntajes de evaluación institucional del Banco Mundial |

Los resultados advierten contra los atajos. En los estados brasileños, las reglas fiscales explican una mejora general, pero los indicadores de capacidad burocrática no se correlacionan con los resultados fiscales <a class="cita" data-ids="src:21a2b193776cf8b4" href="#/documento?p=src:21a2b193776cf8b4">(Araujo, 2006)</a>. En Chiapas, una ley de desarrollo social queda en un nivel institucional básico. Además, las capacidades fiscales y administrativas que deberían sostenerla muestran restricciones <a class="cita" data-ids="doi:a4ee34c74e9a91b2" href="#/documento?p=doi:a4ee34c74e9a91b2">(Martínez Espinoza, 2026)</a>. Sobre la Ley de Acceso a la Información de Brasil, un ensayo advierte que, sin mecanismos y estructuras para aplicarla, la arquitectura jurídica queda como «letra morta» <a class="cita" data-ids="doi:f424155d2b2fa13a" href="#/documento?p=doi:f424155d2b2fa13a">(Santos et al., 2023)</a>.

En conjunto, esta literatura mide capacidad en las personas, los recursos y las organizaciones, no en el número de normas o programas. Contar instrumentos mide la oferta de política, no la aptitud para ejecutarla *(conexión propuesta)*.

#### Una relación de doble vía

Los trabajos revisados describen una causalidad en dos sentidos entre instrumentos y capacidad.

**La capacidad condiciona los instrumentos.** En municipios brasileños, la presencia de una burocracia profesional explica la adopción de legislación regulatoria urbana, incluso al controlar variables demográficas y electorales <a class="cita" data-ids="doi:73a9ce437986e03a" href="#/documento?p=doi:73a9ce437986e03a">(Marenco, 2017)</a>. En Etiopía, la variación espacial del poder infraestructural del partido-Estado explica cómo se implementó un programa de transferencias sociales. En la región de Afar, el Estado delegó responsabilidades en estructuras de clan para compensar su baja capacidad <a class="cita" data-ids="doi:a05f0bf57c029bf6" href="#/documento?p=doi:a05f0bf57c029bf6">(State Infrastructural Power and Social T, 2022)</a>.

**Los instrumentos construyen o desmontan capacidad.** En el proyecto de integración del río São Francisco, nuevos instrumentos de monitoreo y gestión, como comités gestores y salas de situación, redujeron cuellos de botella administrativos <a class="cita" data-ids="doi:abd50720f09696ed" href="#/documento?p=doi:abd50720f09696ed">(Ferreira et al., 2014)</a>. El caso más completo es el del Plan de Acción para la Prevención y el Control de la Deforestación en la Amazonía Legal (PPCDAm) de Brasil <a class="cita" data-ids="doi:9af35961cd767da5" href="#/documento?p=doi:9af35961cd767da5">(Azevedo Moulin, 2024)</a>. Algunas fuentes le atribuyen la caída del 80 % de la deforestación entre 2004 y 2014. Dentro de su canasta de instrumentos, el ordenamiento territorial y el monitoreo y control fueron los de mejor desempeño. La tesis examina cómo cambió Ibama, la agencia federal de fiscalización, en cada ciclo político. Pregunta si esos cambios construyeron o desmontaron capacidad y autonomía.

No todo instrumento externo suma capacidad. Los programas de modernización del Banco Interamericano de Desarrollo (BID) en Brasil y Argentina, entre 1990 y 2002, tuvieron un papel limitado. Incluso con un prestatario comprometido, no aseguraron más capacidad <a class="cita" data-ids="doi:c66d28bf346b35f9" href="#/documento?p=doi:c66d28bf346b35f9">(Makino, 2015)</a>.

#### Continuidad ante el cambio de gobierno

Varios trabajos tocan, sin nombrarla así, la pregunta del empalme. Los burócratas de carrera, al no estar sometidos a los ciclos electorales, disponen de recursos técnicos e informativos para sostener agendas costosas <a class="cita" data-ids="doi:73a9ce437986e03a" href="#/documento?p=doi:73a9ce437986e03a">(Marenco, 2017)</a>. La estabilidad del servidor público se defiende como garantía de continuidad administrativa y de independencia ante presiones externas <a class="cita" data-ids="doi:ed3da44cbd2869c5" href="#/documento?p=doi:ed3da44cbd2869c5">(Ferreira y Vailate, 2020)</a>. La comparación entre Brasil y Argentina lo concreta. Tras la redemocratización, Brasil adoptó concursos competitivos con estabilidad laboral. Argentina mantuvo un reclutamiento basado en lazos personales o partidarios, sin estabilidad <a class="cita" data-ids="src:cff639c69003b72c" href="#/documento?p=src:cff639c69003b72c">(de Souza, 2015)</a>. En Nigeria, el reto declarado es sostener programas a través de los ciclos políticos y administrativos <a class="cita" data-ids="doi:6415e80d8240d98e" href="#/documento?p=doi:6415e80d8240d98e">(Agboola, 2026)</a>.

La otra cara es el desmonte. Un libro reciente examina la trayectoria brasileña de desmonte y reconstrucción de capacidades en un contexto de regresión democrática <a class="cita" data-ids="doi:9b559402e4873f54" href="#/documento?p=doi:9b559402e4873f54">(Ribeiro y Río, 2025)</a>. En Ghana, una enmienda de 2025 a la ley de ingresos petroleros quitó financiación independiente al comité de control, una tendencia centralizadora que puede debilitar la supervisión <a class="cita" data-ids="doi:562dcee4d449c2c6" href="#/documento?p=doi:562dcee4d449c2c6">(Kalla et al., 2026)</a>.

#### Qué se distingue y qué se discute

El peso de la literatura en portugués es notable. Una revisión sistemática de capacidades estatales en Brasil reúne 45 artículos y mapea sus métodos, dimensiones y vacíos <a class="cita" data-ids="doi:d64e9bd1b445ed06" href="#/documento?p=doi:d64e9bd1b445ed06">(Ramelli, 2023)</a>. Un volumen colectivo, cuyo resumen no está disponible, se titula *Capacidades estatais e políticas públicas* <a class="cita" data-ids="src:cec620c7c73914a9" href="#/documento?p=src:cec620c7c73914a9">(Gomide et al., 2014)</a>. Frente a la tradición anglosajona, centrada en medidas nacionales comparadas <a class="cita" data-ids="doi:5bc4d586100e93b6;doi:a5782f1725e50b2c" href="#/documento?p=doi:5bc4d586100e93b6">(Hanson y Sigman, 2021; Besley y Persson, 2007)</a>, la literatura brasileña aporta tres giros:

1. **Plural y sectorial.** Habla de «capacidades estatais» en plural y las estudia por sector: deforestación, salud en la pandemia <a class="cita" data-ids="doi:eb949cfadeac74b8" href="#/documento?p=doi:eb949cfadeac74b8">(Araújo y Ferreira, 2023)</a>, policía <a class="cita" data-ids="doi:4b6ec2d1ae480c5d" href="#/documento?p=doi:4b6ec2d1ae480c5d">(Russo et al., 2022)</a>.
2. **Capacidad para la participación.** Organizar conferencias nacionales exige capacidades técnicas específicas, saberes prácticos que moldean cómo conversan los participantes <a class="cita" data-ids="doi:131c94b3405f2b0c" href="#/documento?p=doi:131c94b3405f2b0c">(Souza, 2016)</a>.
3. **Mutua constitución entre Estado y sociedad.** El enfoque de «encaixes institucionais» estudia cómo los movimientos sociales se institucionalizan en el Estado y producen capacidades <a class="cita" data-ids="doi:bcc98acbd54199cf" href="#/documento?p=doi:bcc98acbd54199cf">(Lavalle et al., 2023)</a>.

En español, el aporte es colombiano y argentino. En la reforma de salud de Colombia y México, los equipos de cambio crearon actores nuevos, pero no transformaron a los viejos, como los ministerios y los institutos de seguridad social <a class="cita" data-ids="doi:6e9d1d59757c8e40" href="#/documento?p=doi:6e9d1d59757c8e40">(Rossetti y Garzón Mogollón, 2002)</a>. La Corte Constitucional colombiana, tras la sentencia T-025 de 2004, actuó como productora de cambio institucional ante la ineficiencia del Ejecutivo <a class="cita" data-ids="src:f09eeec5c24230e5" href="#/documento?p=src:f09eeec5c24230e5">(Carolina Morales, 2013)</a>. En Argentina, se discute qué capacidades burocráticas alimenta la oferta universitaria en administración pública <a class="cita" data-ids="doi:53d3d416deb42d74" href="#/documento?p=doi:53d3d416deb42d74">(Mansilla et al., 2019)</a>.

#### Qué aporta y qué no a nuestra pregunta

- **P7 (¿mide esto la capacidad del Estado?).** Es el aporte central, y es una advertencia. Ningún trabajo mide capacidad por la cantidad de instrumentos. Varios señalan que leyes robustas conviven con resultados pobres <a class="cita" data-ids="doi:a4ee34c74e9a91b2;doi:562dcee4d449c2c6;doi:bc8046d35e26676c" href="#/documento?p=doi:a4ee34c74e9a91b2">(Martínez Espinoza, 2026; Kalla et al., 2026; Hofisi y Lamidi, 2026)</a>.
- **P1 y P3.** <a class="cita" data-ids="doi:9af35961cd767da5" href="#/documento?p=doi:9af35961cd767da5">Azevedo Moulin (2024)</a> toma una política como unidad general, una organización como subunidad y lee los cambios por ciclo político. Es el diseño más cercano al del laboratorio.
- **P2.** La doble vía entre instrumentos y capacidad sugiere un tipo de arista: «este instrumento crea o requiere tal capacidad» *(conexión propuesta)*.
- **P5, P6 y P8.** Esta literatura no extrae instrumentos desde texto ni trata el informe de empalme como objeto.

> [!IMPORTANT]
> **Conexión propuesta.** El mapa de instrumentos no mide capacidad por sí solo, pero puede ser una de sus capas. Si cada nodo se ancla a la organización que lo ejecuta, se puede observar si un instrumento sobrevive al cambio de gobierno junto con su burocracia, o si queda como letra muerta. La persistencia de un instrumento entre capas, cruzada con datos de planta de personal, sería un indicador de capacidad más honesto que el conteo. Esto conecta con la sección 4.3 (cambio institucional gradual) y la 4.8 (transiciones de gobierno).

#### En síntesis

La capacidad estatal reside en burocracias, recursos y organizaciones que persisten entre gobiernos; el mapa de instrumentos sirve para leerla solo si se cruza con esas bases.

### 4.3 Cambio institucional gradual

#### Una cámara que nadie abolió

El Partido Laborista británico nació en 1900 con el compromiso de eliminar la Cámara de los Lores. Era una asamblea hereditaria de aristócratas, y los votantes laboristas estaban excluidos de ella casi por definición. Sin embargo, el laborismo no la desmanteló, aunque tuvo varias oportunidades durante el siglo XX <a class="cita" data-ids="doi:ae8e881118ab3ed7" href="#/documento?p=doi:ae8e881118ab3ed7">(Mahoney y Thelen, 2009)</a>. La cámara cambió por pasos medidos. Un gobierno liberal recortó sus poderes en 1911. Uno conservador alteró su composición en 1958 con los títulos vitalicios. Uno laborista redujo drásticamente los miembros hereditarios en 2000 <a class="cita" data-ids="doi:ae8e881118ab3ed7" href="#/documento?p=doi:ae8e881118ab3ed7">(Mahoney y Thelen, 2009)</a>. Hubo tres gobiernos de signo distinto y ninguna abolición, y aun así resultó una institución muy diferente.

Ese es el problema de esta corriente, y se parece al nuestro: en cada empalme, un gobierno recibe lo que dejó otro y decide qué conserva, qué añade y qué abandona *(conexión propuesta)*.

#### Qué estudia esta literatura

El cambio institucional gradual es la transformación lenta y por partes de las reglas formales e informales que ordenan la vida política. <a class="cita" data-ids="doi:ae8e881118ab3ed7" href="#/documento?p=doi:ae8e881118ab3ed7">Mahoney y Thelen (2009)</a> sostienen que estos cambios son menos vistosos que las rupturas, pero pueden pesar lo mismo en la conducta de las personas y en los resultados políticos.

La corriente nace dentro del institucionalismo histórico, la escuela que explica el presente por las decisiones del pasado. Esa escuela privilegió durante décadas la continuidad. <a class="cita" data-ids="src:a097f8a763fd4e7c" href="#/documento?p=src:a097f8a763fd4e7c">Monteiro (2016)</a> resume la crítica: los enfoques dominantes concebían el cambio solo como un choque externo y abrupto. Así dejaban fuera las fuentes internas (*endógenas*) del cambio.

La alternativa, formulada por Mahoney y Thelen (2010), parte de una idea sencilla. Las reglas nunca son del todo claras ni se cumplen solas. Los problemas de interpretación y de ejecución abren un margen para que los actores apliquen las normas de maneras nuevas <a class="cita" data-ids="src:d42d680293286b2e" href="#/documento?p=src:d42d680293286b2e">(Rodrigues, 2011)</a>. La teoría liga cada forma de cambio con el contexto político y con las propiedades de la institución <a class="cita" data-ids="src:d42d680293286b2e" href="#/documento?p=src:d42d680293286b2e">(Rodrigues, 2011)</a>.

#### Cuatro maneras de cambiar sin romper

El marco distingue cuatro modos de cambio. Para verlos, pensemos en el reglamento de un salón comunal de barrio.

| Modo | Qué pasa con la regla vieja | Ejemplo cotidiano | Caso en esta literatura |
|---|---|---|---|
| Estratificación (*layering*) | Sigue vigente; se le agregan reglas nuevas encima | Se crea un segundo comité, sin tocar el primero | Servicio cívico en Israel <a class="cita" data-ids="doi:8eb09dfd1c8560cc" href="#/documento?p=doi:8eb09dfd1c8560cc">(Bick, 2016)</a> |
| Deriva (*drift*) | No cambia en el papel, pero el entorno sí, y nadie la actualiza | La cuota de uso queda fija y la inflación la vuelve simbólica | Dinastías políticas en Indonesia <a class="cita" data-ids="doi:c99c1d672cf362b6" href="#/documento?p=doi:c99c1d672cf362b6">(Kenawas, 2023)</a> |
| Conversión (*conversion*) | Sigue escrita igual, pero se reinterpreta para otros fines | El salón de reuniones pasa a funcionar como aula | Guardas municipales en Brasil <a class="cita" data-ids="src:d42d680293286b2e" href="#/documento?p=src:d42d680293286b2e">(Rodrigues, 2011)</a> |
| Desplazamiento (*displacement*) | Se retira y se reemplaza por otra | Se deroga el reglamento y se adopta uno nuevo | Servicio cívico en Israel <a class="cita" data-ids="doi:8eb09dfd1c8560cc" href="#/documento?p=doi:8eb09dfd1c8560cc">(Bick, 2016)</a> |

**Estratificación y desplazamiento.** <a class="cita" data-ids="doi:8eb09dfd1c8560cc" href="#/documento?p=doi:8eb09dfd1c8560cc">Bick (2016)</a> estudia el servicio nacional civil en Israel. Allí la estratificación fue una estrategia conveniente, porque el tema estaba muy cargado. Los ultraortodoxos y los ciudadanos árabes se oponían a cualquier forma de servicio. Con estratificación y desplazamiento, el trabajo explica un cambio gradual, pero acumulativo y significativo.

**Deriva.** En el mismo caso, el Alto Tribunal de Justicia actuó como catalizador y obligó al gobierno a poner fin a la deriva de la política <a class="cita" data-ids="doi:8eb09dfd1c8560cc" href="#/documento?p=doi:8eb09dfd1c8560cc">(Bick, 2016)</a>. En Indonesia, las dinastías políticas se más que triplicaron entre 2010 y 2018, en un solo ciclo electoral <a class="cita" data-ids="doi:c99c1d672cf362b6" href="#/documento?p=doi:c99c1d672cf362b6">(Kenawas, 2023)</a>. <a class="cita" data-ids="doi:c99c1d672cf362b6" href="#/documento?p=doi:c99c1d672cf362b6">Kenawas (2023)</a> lo atribuye a los cambios graduales posteriores a la transición democrática de 1998, que los aspirantes a dinastía aprovecharon para provocar derivas institucionales.

**Conversión.** <a class="cita" data-ids="src:d42d680293286b2e" href="#/documento?p=src:d42d680293286b2e">Rodrigues (2011)</a> estudia las Guardas Municipales brasileñas tras la inducción del Gobierno Federal en las reformas de la Política Nacional de Seguridad Pública, iniciadas en los años 2000. La encuesta de perfil municipal del Instituto Brasileño de Geografía y Estadística (IBGE) de 2006 registró que esas guardas ejercían funciones de policía ostensiva. Esto contradice el artículo 144 de la Constitución. La norma no cambió; cambió el uso que se le dio.

#### Leer el cambio a través de los instrumentos

La mayoría de estos trabajos observa instituciones en general. Unos pocos leen el cambio a través de los instrumentos, es decir, de las herramientas concretas con que actúa el Estado:

- <a class="cita" data-ids="src:1127d2fcff516780" href="#/documento?p=src:1127d2fcff516780">Martínez Vásquez (2016)</a> busca los mecanismos causales del cambio en la política patrimonial. Para ello hace un inventario de instrumentos del sector con el modelo NATO de Hood, reformulado por Howlett. NATO agrupa los instrumentos en información (*nodality*), autoridad, recursos financieros (*treasure*) y organización. El inventario distingue además una dimensión sustantiva y una procedimental.
- <a class="cita" data-ids="doi:c2a00009e416c207" href="#/documento?p=doi:c2a00009e416c207">Bezerra (2019)</a> sigue al Partido de los Trabajadores de Brasil entre 1980 y 2016. El sentido de «participación» cambió gradualmente, y ese cambio se expresa en los instrumentos priorizados. Se pasó de los Consejos Populares de los años ochenta al Sistema Nacional de Participación de 2014. El autor propone una dinámica relacional: adoptar un instrumento moldea las preferencias ideológicas y, a la vez, las refleja. Su fuente es el análisis sistemático de resoluciones y publicaciones partidarias.
- <a class="cita" data-ids="doi:bbdbaef3512d2a42" href="#/documento?p=doi:bbdbaef3512d2a42">Lockwood (2015)</a> analiza cómo el regulador británico creó, en los años 2000, un espacio protegido para la innovación en redes eléctricas. Ese espacio tomó la forma de mecanismos de financiación dentro del régimen regulatorio.

> [!IMPORTANT]
> **Conexión propuesta.** El diseño de <a class="cita" data-ids="doi:c2a00009e416c207" href="#/documento?p=doi:c2a00009e416c207">Bezerra (2019)</a> es el más cercano al del laboratorio: una secuencia de instrumentos extraída de documentos a lo largo del tiempo. Las diferencias son dos. Su corpus son documentos de partido, no informes de gobierno. Y no formaliza las relaciones entre instrumentos como una red.

#### Casos de Brasil y Colombia

En Brasil, <a class="cita" data-ids="src:a097f8a763fd4e7c" href="#/documento?p=src:a097f8a763fd4e7c">Monteiro (2016)</a> estudia la reforma del sistema de salud entre 1975 y 2015. Allí el cambio surgió de demandas y estrategias de la sociedad civil. La autora pregunta por qué políticas que rompen formalmente con el *statu quo* no siguen esa dirección al implementarse. <a class="cita" data-ids="doi:ad64a06afacb0b5a" href="#/documento?p=doi:ad64a06afacb0b5a">Miranda (2017)</a> examina el acogimiento institucional de niños y adolescentes. Las decisiones de la Era Vargas dificultaron aplicar el Código de Menores de 1979 y el Estatuto del Niño y del Adolescente de 1990. Las innovaciones avanzaron recién a mediados de los 2000, cuando se fortaleció la burocracia de asistencia social.

En Colombia, <a class="cita" data-ids="doi:7bc82e3c0bf6e853" href="#/documento?p=doi:7bc82e3c0bf6e853">Cremades (2026)</a> explica la evolución de la inteligencia estatal con dos coyunturas críticas. La primera se abrió en los años iniciales del Frente Nacional. La segunda, con las negociaciones de paz con las Fuerzas Armadas Revolucionarias de Colombia-Ejército del Pueblo (FARC-EP). Entre ambas, el autor identifica modos de cambio gradual y subraya la debilidad institucional y las instituciones informales. <a class="cita" data-ids="src:58fdf96a79eaa777" href="#/documento?p=src:58fdf96a79eaa777">Gómez Vargas et al. (2023)</a> proponen un observatorio de conflictos rurales que combina institucionalismo histórico y análisis de redes, un cruce poco frecuente.

En español y portugués aparecen acentos que no están en los trabajos en inglés de este conjunto: la debilidad institucional y lo informal, la capacidad del Estado y la sociedad civil como motor del cambio.

#### Estructura heredada o agencia

El debate interno central es cuánto pesa lo heredado frente a lo que hacen los actores (su agencia). Las posiciones se ordenan así:

- **Peso de la herencia.** Las decisiones previas favorecen ciertas capacidades estatales en detrimento de otras, y eso explica por qué cuesta cambiar <a class="cita" data-ids="doi:ad64a06afacb0b5a" href="#/documento?p=doi:ad64a06afacb0b5a">(Miranda, 2017)</a>. En el caso japonés en Mindanao, el enfoque de seguridad humana persiste porque se refuerza a sí mismo; el resultado es «continuidad con cambio» <a class="cita" data-ids="doi:dbb64ddf724edf63" href="#/documento?p=doi:dbb64ddf724edf63">(Tana, 2021)</a>.
- **Peso de los actores.** El vínculo causal está en el rol y las estrategias de los actores. La estabilidad misma exige una movilización política activa y constante <a class="cita" data-ids="src:a097f8a763fd4e7c" href="#/documento?p=src:a097f8a763fd4e7c">(Monteiro, 2016)</a>. Las instituciones no se perpetúan solas, contra lo que sostiene la tesis de la dependencia de la trayectoria (*path dependence*).
- **Posiciones intermedias.** <a class="cita" data-ids="doi:7bc82e3c0bf6e853" href="#/documento?p=doi:7bc82e3c0bf6e853">Cremades (2026)</a> combina coyunturas críticas con cambio gradual. <a class="cita" data-ids="doi:bbdbaef3512d2a42" href="#/documento?p=doi:bbdbaef3512d2a42">Lockwood (2015)</a> encuentra que las teorías son coherentes con la evidencia, pero que su caracterización de los actores del cambio es demasiado rígida. <a class="cita" data-ids="doi:8eb09dfd1c8560cc" href="#/documento?p=doi:8eb09dfd1c8560cc">Bick (2016)</a> añade que un tribunal puede impulsar la reforma gradual y también descarrilarla.

#### Qué aporta y qué no a nuestra pregunta

**P3 (cambio entre gobiernos).** Es el aporte principal: un vocabulario preciso para nombrar el cambio sin ruptura.

> [!IMPORTANT]
> **Conexión propuesta.** Los cuatro modos pueden traducirse en operaciones entre capas de la red. Estratificación: aparece un nodo nuevo junto a los viejos. Desplazamiento: un nodo desaparece y otro ocupa sus vínculos. Conversión: un nodo conserva su nombre, pero cambian sus aristas o su propósito declarado. Deriva: el nodo sigue igual mientras cambia lo que lo rodea.

**P1 (instrumento como unidad).** Apoyo parcial. <a class="cita" data-ids="src:1127d2fcff516780" href="#/documento?p=src:1127d2fcff516780">Martínez Vásquez (2016)</a> y <a class="cita" data-ids="doi:c2a00009e416c207" href="#/documento?p=doi:c2a00009e416c207">Bezerra (2019)</a> usan instrumentos para observar el cambio, pero son excepciones.

**P2 (relaciones entre instrumentos).** Casi nada. La teoría describe cómo cambia cada regla, no cómo se encadenan las reglas entre sí (ver la sección 4.4).

**P4 (herramientas formales).** <a class="cita" data-ids="doi:4f1753d1a305489d" href="#/documento?p=doi:4f1753d1a305489d">Tang (2018)</a> usa el análisis cualitativo comparado (*Qualitative Comparative Analysis*, QCA), que compara casos como combinaciones de condiciones. Con 20 protestas ambientales en China (2007–2014) distingue el cambio puntual de un proyecto del cambio duradero de la política. Esa distinción sirve para clasificar lo que pasa entre gobiernos *(conexión propuesta)*.

**P7 (capacidad estatal).** <a class="cita" data-ids="doi:ad64a06afacb0b5a" href="#/documento?p=doi:ad64a06afacb0b5a">Miranda (2017)</a> conecta los legados con las capacidades del Estado (ver la sección 4.2).

**P8 (empalme).** Ningún trabajo trata la transición de gobierno como corpus. Además, estos estudios miran décadas, no ciclos de cuatro años.

Hay dos límites serios. Primero, la deriva y la conversión casi no se ven en el texto normativo. <a class="cita" data-ids="src:d42d680293286b2e" href="#/documento?p=src:d42d680293286b2e">Rodrigues (2011)</a> detectó la conversión con una encuesta sobre la práctica, no con las normas. Un informe de empalme podría callar justo esos cambios *(conexión propuesta)*. Segundo, esta literatura ubica la causa del cambio en los actores. Una red solo de instrumentos describiría el cambio sin explicarlo; convendría registrar quién impulsa cada instrumento *(conexión propuesta)*.

#### En síntesis

El cambio institucional gradual ofrece al laboratorio el lenguaje para leer cada empalme como una suma de capas, olvidos, reinterpretaciones y reemplazos, aunque el texto por sí solo no revelará todo lo que cambia.

### 4.4 Instrumentos y combinaciones de instrumentos

#### Muchos instrumentos, pocas parejas

Entre 2004 y 2023, la política china de seguridad pública urbana produjo 13.841 textos oficiales con instrumentos. Al convertirlos en redes, la cantidad de instrumentos creció mucho cada año. Pero las combinaciones observadas siguieron siendo una fracción pequeña de todas las parejas posibles <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026)</a>. El Estado dispone de muchas herramientas y combina pocas. Esa escasez es justo lo que un mapa de instrumentos permite ver.

#### El instrumento como unidad de análisis

Esta literatura estudia las herramientas con que el Estado actúa. Su punto de partida canónico es *The Tools of Government* de Hood (1983). Veinte años después, <a class="cita" data-ids="doi:f6a75354df33c1a7" href="#/documento?p=doi:f6a75354df33c1a7">Hood (2007)</a> distingue tres maneras de estudiar instrumentos. La primera cuenta formas de institución como herramientas. La segunda estudia la política de la elección de herramientas. La tercera busca categorías genéricas, libres de una institución o una tecnología concreta. Según el autor, las tres hacen preguntas distintas; no compiten por responder la misma. Además, sostiene que el cambio tecnológico vuelve más necesaria la mirada genérica para comparar.

La tradición lusófona ofrece una definición operativa. <a class="cita" data-ids="doi:d05da8d35e4bf836" href="#/documento?p=doi:d05da8d35e4bf836">Medeiros y Ollaik (2011)</a> definen el instrumento gubernamental como «un método identificable» con el que se estructura la acción colectiva frente a un problema público. Su caso es la administración federal brasileña. Allí conviven instrumentos tradicionales (gestión directa, incentivos económicos, convenios, concesiones) con otros más recientes. Los autores piden sacar del terreno ideológico el debate entre gestión directa e indirecta. Proponen una agenda de investigación con cuatro líneas.

La condición «identificable» es la que vuelve posible extraer instrumentos de un texto: si se identifica, se puede etiquetar *(conexión propuesta)*.

#### Del instrumento suelto a la combinación

El paso siguiente es mirar varios instrumentos a la vez. La combinación de instrumentos (*policy mix*) es el conjunto de herramientas que actúan sobre un mismo problema. Su idea central es simple: el efecto de un instrumento depende de los otros con los que convive.

<a class="cita" data-ids="doi:473e3b5f070cf906" href="#/documento?p=doi:473e3b5f070cf906">Barling y Parsons (2022)</a> lo muestran con la compra pública de alimentos sostenibles. Revisaron casos de varios países. Encontraron que la compra pública interactúa con muchos otros instrumentos. Algunas interacciones refuerzan su efecto y otras lo socavan. De ahí proponen pensar en un «paquete» de instrumentos y no en uno aislado.

<a class="cita" data-ids="doi:0874f737e35afec7" href="#/documento?p=doi:0874f737e35afec7">Gouveia y Bessa (2022)</a> ordenan el análisis en cinco pasos, aplicados a la pobreza energética: definir objetivos, seleccionar instrumentos, analizar cada uno, analizar sus interacciones y evaluar. Su aporte principal es un criterio claro, pero adaptable, para el cuarto paso. Otros trabajos califican la combinación completa con cuatro atributos: consistencia, coherencia, exhaustividad y credibilidad <a class="cita" data-ids="doi:d9b38f9ab8f54d57;doi:fa6c8f6bc91c1ca0" href="#/documento?p=doi:d9b38f9ab8f54d57">(Zepa y Hoffmann, 2023; Soergel et al., 2024)</a>.

#### Tipos de interacción entre instrumentos

Esta es la única teoría disponible sobre lo que en nuestro mapa serían las aristas. Conviene ordenar sus categorías.

| Tipo | Qué significa | Dónde aparece |
|---|---|---|
| Refuerzo | Un instrumento aumenta el efecto de otro | <a class="cita" data-ids="doi:473e3b5f070cf906" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022)</a> |
| Socavamiento | Un instrumento reduce o bloquea el efecto de otro | <a class="cita" data-ids="doi:473e3b5f070cf906" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022)</a> |
| Complementariedad | Dos instrumentos cubren partes distintas del problema y suman | <a class="cita" data-ids="doi:3b0fdeaee9347327;doi:ce26aedf1fc75142" href="#/documento?p=doi:3b0fdeaee9347327">(Pierre, 2012; Shan et al., 2025)</a> |
| Desplazamiento (*crowding-out*) | Un instrumento sustituye o anula el efecto que tendría otro | Indicio: un trabajo sin resumen disponible, titulado *Policy complementary or policy crowding-out?* <a class="cita" data-ids="doi:77ee5283556d3d9c" href="#/documento?p=doi:77ee5283556d3d9c">(Zhou et al., 2023)</a> |
| Secuencia | El orden en que entran los instrumentos cambia el resultado | <a class="cita" data-ids="doi:462c422ebb0e415f" href="#/documento?p=doi:462c422ebb0e415f">(Martínez, 2026)</a>; indicio en el título *Carrot first, stick second?* <a class="cita" data-ids="doi:28f17abb059bf1c1" href="#/documento?p=doi:28f17abb059bf1c1">(Ros et al., 2024)</a> |

Hay evidencia empírica de que la combinación importa. Con empresas pequeñas y medianas chinas (2011–2020), <a class="cita" data-ids="doi:ce26aedf1fc75142" href="#/documento?p=doi:ce26aedf1fc75142">Shan et al. (2025)</a> encuentran que la combinación estimula más la innovación que un instrumento solo. En Francia, <a class="cita" data-ids="doi:3b0fdeaee9347327" href="#/documento?p=doi:3b0fdeaee9347327">Pierre (2012)</a> describe certificaciones deportivas «potencialmente concurrentes» tras la liberalización; se ensayan instrumentos para darles complementariedad y legibilidad. <a class="cita" data-ids="doi:462c422ebb0e415f" href="#/documento?p=doi:462c422ebb0e415f">Martínez (2026)</a> compara la electromovilidad en China, Estados Unidos y Japón (2010–2025). Concluye que diseñar política es menos elegir instrumentos que alinearlos en el tiempo y secuenciarlos.

#### Redes de co-ocurrencia: el vecino más cercano

El trabajo de <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">Han et al. (2026)</a> es el más parecido a nuestra propuesta. Su método tiene tres pasos:

1. **Extracción.** Sobre los 13.841 textos, un modelo de reconocimiento de entidades nombradas (*named entity recognition*, NER) etiqueta instrumentos de grano fino. Un modelo NER es un programa que marca fragmentos de texto como entidades de un tipo dado.
2. **Red anual.** Para cada año construyen una red. Los nodos son instrumentos. Hay arista cuando dos instrumentos aparecen en el mismo texto.
3. **Modelo estadístico.** Combinan descripción de redes con modelos exponenciales de grafos aleatorios (*exponential random graph models*, ERGM). Un ERGM estima qué rasgos de los nodos y qué patrones locales de vínculos hacen que la red observada sea más probable que una red al azar.

Los resultados son cuatro. Las redes crecieron, pero siguieron siendo ralas. La participación de los instrumentos fue desigual: los vínculos se concentran alrededor de instrumentos muy conectados. La frecuencia de uso y la pertenencia a la misma categoría (homofilia) se asocian de forma estable con formar combinaciones. Y los cambios anuales corresponden, a grandes rasgos, con los cambios de la agenda de seguridad pública.

<a class="cita" data-ids="doi:d2c25838cbf2d635" href="#/documento?p=doi:d2c25838cbf2d635">Wang et al. (2026)</a> hacen algo parecido a menor escala. Analizan 26 documentos de eficiencia energética en edificios de Tianjin (1991–2025) con análisis de contenido y de redes. Encuentran fases: del control único a incentivos diversos. También señalan margen de mejora en sinergia y continuidad.

> [!IMPORTANT]
> **Conexión propuesta.** Co-ocurrir no es depender. Que dos instrumentos aparezcan en el mismo texto es una relación simétrica y sin dirección: dice que conviven, no cómo se relacionan. Una dependencia tiene dirección y tipo: un fondo *financia* un programa; una ley *habilita* un plan. La red de Han y colegas mide la primera; nuestro mapa necesita la segunda. Su diseño sirve como línea base: si las aristas dirigidas y tipadas no dicen más que la co-ocurrencia, no justifican su costo de extracción. Además, sus hallazgos dan hipótesis contrastables para los informes de empalme: redes ralas, concentración en pocos instrumentos y homofilia por categoría.

#### El instrumento como dispositivo político

La tradición francófona, en la línea de Lascoumes y Le Galès (2004), no trata el instrumento como herramienta neutra. Lo trata como dispositivo: una pieza técnica que también organiza relaciones de poder. Los trabajos en francés y portugués muestran esa carga.

- **Europa.** <a class="cita" data-ids="doi:0145816a551fcb79" href="#/documento?p=doi:0145816a551fcb79">Bart y Ravinet (2011)</a> estudian el proceso de Bolonia en educación superior. Un proceso suave y voluntario quedó pilotado por un instrumento transversal, el inventario de avances (*stocktaking*). Ese instrumento terminó ejerciendo una restricción sobre los Estados.
- **Brasil.** <a class="cita" data-ids="doi:d6e57ab11436695c" href="#/documento?p=doi:d6e57ab11436695c">Archipavas (2017)</a> compara dos consorcios del Vale do Ribeira: uno nacido desde abajo y otro desde el gobierno federal. Los actores se apropiaron de ambos según sus intereses. Los objetivos originales cambiaron de trayectoria y los instrumentos pasaron a funcionar por inercia.
- **Salud laboral en Francia.** <a class="cita" data-ids="doi:f9973da60ba2391d" href="#/documento?p=doi:f9973da60ba2391d">Dedieu y Jouzel (2020)</a> muestran que lógicas administrativas filtran qué datos epidemiológicos se convierten en instrumentos.

En español, varios trabajos colombianos y mexicanos usan el instrumento como categoría. <a class="cita" data-ids="doi:68152ce60094b1f9" href="#/documento?p=doi:68152ce60094b1f9">Ruano Ibarra (2017)</a> estudia la red regional de emprendimiento del Cauca, creada por ley. La noción de red cubrió el traslado de responsabilidades a actores locales y la abstención del gobierno. <a class="cita" data-ids="src:4d6097cd6f30e5c4" href="#/documento?p=src:4d6097cd6f30e5c4">Alberto y Paz Noguera (2016)</a> usan los instrumentos como insumo principal para rastrear el proceso de la política de regalías en Colombia. Pero cuando estos trabajos dibujan redes, los nodos son actores, no instrumentos <a class="cita" data-ids="src:fa42454f8afb0920;src:a7d1d662b9f375f6;doi:3064601ae61b4a39" href="#/documento?p=src:fa42454f8afb0920">(Avimael y Ceballos, 2012; Llorente Martínez, 2021; Cadena Inostroza et al., 2014)</a>. Eso respalda la hipótesis del laboratorio (ver la sección 4.1, Redes de política).

#### Qué aporta y qué no a nuestra pregunta

- **P1 (unidad de análisis).** Sí. La literatura acepta el instrumento como unidad y ofrece definiciones operativas <a class="cita" data-ids="doi:f6a75354df33c1a7;doi:d05da8d35e4bf836" href="#/documento?p=doi:f6a75354df33c1a7">(Hood, 2007; Medeiros y Ollaik, 2011)</a>.
- **P2 (teoría de las relaciones).** Parcial. Refuerzo, socavamiento, complementariedad y desplazamiento describen *efectos* sobre un resultado. No describen relaciones *declaradas* en un texto, como «financia» o «habilita». Traducir una cosa a la otra es trabajo nuestro *(conexión propuesta)*.
- **P3 (cambio entre gobiernos).** Indicios. Las redes anuales siguen la agenda <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026)</a>. Los instrumentos sobreviven por inercia y cambian de sentido <a class="cita" data-ids="doi:d6e57ab11436695c" href="#/documento?p=doi:d6e57ab11436695c">(Archipavas, 2017)</a>.
- **P4 (herramientas formales).** Sí, para redes de una capa: ERGM y análisis de redes sobre instrumentos <a class="cita" data-ids="doi:11e694e1d13ca2d3;doi:d2c25838cbf2d635" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026; Wang et al., 2026)</a>. Nada multicapa (ver la sección 4.6).
- **P5 (extracción desde texto).** Hay un antecedente a gran escala con NER <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026)</a>. Su resumen no reporta medidas de fiabilidad.
- **P6, P7 y P8.** Sin aporte directo. Nadie valida con comunidades, mide capacidad estatal con estas redes ni usa informes de empalme.

El vacío más claro: nadie modela dependencias dirigidas entre instrumentos, ni las sigue de un gobierno al siguiente.

#### En síntesis

Esta corriente legitima el instrumento como nodo y da el único vocabulario para sus vínculos, pero mide convivencia y efectos, no las dependencias que un informe de empalme declara.

### 4.5 Texto de gobierno como dato y modelos de lenguaje

#### El mismo texto, cien respuestas

Un equipo entregó 424 noticias a un mismo modelo de lenguaje y pidió clasificar cada una cien veces <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a>. Las respuestas no fueron siempre iguales. Aun así, al agrupar unas veinte corridas por noticia, el acuerdo entre ellas superó 0,94 en una escala donde 1 es acuerdo perfecto. Otro estudio llegó a la conclusión opuesta: cambiar una palabra de la instrucción, o repetir la misma entrada, alteraba la clasificación por debajo de los umbrales científicos <a class="cita" data-ids="doi:b3d0d6ed3a9cce32" href="#/documento?p=doi:b3d0d6ed3a9cce32">(Reiss, 2023)</a>. Para un proyecto que quiere extraer instrumentos desde informes de empalme con un modelo de lenguaje, esa tensión es el punto de partida.

#### Qué es esta literatura

Esta corriente trata los documentos de gobierno (planes, leyes, normas) como datos. Su idea básica: un corpus grande de texto oficial puede convertirse en tablas, categorías o redes que se comparan en el tiempo. Un modelo de lenguaje es un programa entrenado con enormes cantidades de texto que genera, etiqueta o extrae información a partir de una instrucción escrita.

El ejemplo más cercano al proyecto es colombiano. <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">Sánchez Rippe (2026)</a> procesa trece Planes Nacionales de Desarrollo (PND) para reconstruir la política minero-energética entre 1974 y 2026. Construye un libro de códigos (*codebook*): un manual que dice cómo asignar cada categoría. Con él clasifica cada fragmento según nivel institucional, modo de cambio, profundidad y sentidos de justicia energética. Las cifras del trabajo:

- 1.124 fragmentos examinados;
- 476 codificaciones de cambio institucional validadas;
- 464 instrumentos oficiales que respaldan esas codificaciones;
- extracción asistida por modelos de lenguaje y verificada a mano, más un análisis lexicométrico (conteo sistemático de vocabulario).

El resultado: casi nueve de cada diez cambios agregaron capas sobre los arreglos existentes, es decir, fueron estratificación (*layering*) en el sentido de Mahoney y Thelen (2010) (ver la sección 4.3). Además, 138 cambios incorporaron justicia energética, sobre todo en su dimensión distributiva. El vocabulario fósil siguió presente en los trece planes, mientras el climático creció después de 2014. La tesis concluye que Colombia reorientó su política con capas nuevas, sin sustituir la base heredada de los combustibles fósiles <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">(Sánchez Rippe, 2026)</a>.

#### Por qué piensa así: fiabilidad antes que validez

El supuesto central viene del análisis de contenido clásico. Una codificación solo puede ser válida si antes es fiable. Validez significa que la categoría mide lo que dice medir. Fiabilidad significa que el procedimiento da el mismo resultado cuando se repite.

La forma habitual de medir fiabilidad es la fiabilidad entre codificadores (*intercoder reliability*). Dos o más personas codifican el mismo material por separado y se calcula cuánto coinciden. El alfa de Krippendorff es la medida más usada para eso. En palabras sencillas, compara el acuerdo observado con el acuerdo que se obtendría al azar. Vale 1 si el acuerdo es total y 0 si no supera al azar. En la tradición de Krippendorff, 0,80 suele tomarse como mínimo aceptable. El kappa (κ) es una medida parecida, más común con dos codificadores.

Un modelo de lenguaje genera respuestas con un componente aleatorio. Por eso <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">Hsu y Hsu (2026)</a> proponen tratar cada corrida del modelo como si fuera un codificador distinto. Así pueden aplicar las mismas medidas de acuerdo que se usan con personas. Su protocolo de estabilidad semántica (*Semantic Stability Protocol*) clasifica cada caso en tres estratos:

| Estabilidad del caso | Procedimiento |
|---|---|
| Alta | Se acepta la decisión agregada de las corridas |
| Moderada | Se generan corridas adicionales y se vuelve a medir |
| Baja | Se envía a revisión humana |

Las corridas sin agrupar ya alcanzaron un alfa de 0,8485 en ese caso <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a>. La lección práctica es concreta: repetir corridas, agregar los resultados y reservar la revisión humana para los casos inestables.

#### Cómo se usa: cuatro casos

**Fiabilidad frente a personas.** Varios trabajos comparan las etiquetas que asigna el modelo con las de codificadores humanos. Los resultados varían mucho según la tarea:

| Trabajo | Tarea | Acuerdo reportado |
|---|---|---|
| <a class="cita" data-ids="doi:5674ceaa6e1c710b" href="#/documento?p=doi:5674ceaa6e1c710b">(Razak et al., 2025)</a> | 14.938 reseñas de hospitales en Malasia; el modelo generó un libro de 41 códigos | κ = 0,81 entre persona y modelo |
| <a class="cita" data-ids="doi:dc09cf1472277904" href="#/documento?p=doi:dc09cf1472277904">(Biggs et al., 2026)</a> | Asignar escalas ordinales a respuestas narrativas en salud | κ ponderado entre 0,44 y 0,52; α entre 0,69 y 0,76 |
| <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a> | 424 noticias chinas, cinco categorías, cien corridas | α = 0,8485 sin agrupar; > 0,94 con unas veinte corridas |

<a class="cita" data-ids="doi:dc09cf1472277904" href="#/documento?p=doi:dc09cf1472277904">Biggs et al. (2026)</a> añaden un matiz: el modelo reprodujo bien la distribución general de respuestas, pero el acuerdo caso por caso fue moderado. Para un mapa de instrumentos, el detalle por caso es lo que importa *(conexión propuesta)*.

**Grafos de legislación.** Un grafo de conocimiento (*knowledge graph*) es una red donde los nodos son entidades y las aristas son relaciones con nombre. <a class="cita" data-ids="doi:d0c3166e059032c0" href="#/documento?p=doi:d0c3166e059032c0">Colombo et al. (2025)</a> construyen uno con la legislación italiana. Parten del estándar Akoma Ntoso, un formato que marca la estructura de las leyes con etiquetas e identificadores. Modelan las referencias entre leyes como aristas. Luego usan modelos abiertos ajustados (BERT y Mistral-7B) para completar y enriquecer las propiedades de nodos y aristas.

**Grafos de política climática.** <a class="cita" data-ids="doi:7922ce4fbdec6d96" href="#/documento?p=doi:7922ce4fbdec6d96">Wu et al. (2025)</a> extraen un grafo desde las políticas chinas de «doble carbono». Combinan los atributos externos de cada política con su contenido conceptual. El grafo incluye redes de citas, roles institucionales, fuerza legal, objetivos y medidas. Hallan que los documentos de máximo nivel cumplen un papel de guía y de puente. También que China complementa las directivas administrativas con más instrumentos de mercado y financieros.

**Temas que evolucionan.** <a class="cita" data-ids="doi:392df0c34ad7d8f5" href="#/documento?p=doi:392df0c34ad7d8f5">Wang y Mai (2024)</a> procesan 133 documentos de política de vehículos de nueva energía en China (2007–2023). Usan modelado dinámico de tópicos, una técnica que agrupa palabras en temas y sigue su cambio en el tiempo. La red de coocurrencia de palabras clave pasó de 16 temas dispersos a 14 temas coordinados. Un índice de coordinación subió de 30 a 951, que los autores leen como complementariedad entre instrumentos (ver la sección 4.4).

#### Qué se distingue y qué se discute

El primer desacuerdo es sobre la confianza en los modelos generales. <a class="cita" data-ids="doi:b3d0d6ed3a9cce32" href="#/documento?p=doi:b3d0d6ed3a9cce32">Reiss (2023)</a> desaconseja usarlos sin supervisión y pide comparar siempre con datos anotados por personas. <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">Hsu y Hsu (2026)</a> sostienen que la variación aleatoria puede gobernarse con las herramientas clásicas de fiabilidad. Ambos coinciden en que agrupar repeticiones mejora el acuerdo.

El segundo desacuerdo es sobre el tamaño del modelo. En la clasificación de sentencias coreanas, un modelo pequeño ajustado al dominio jurídico (KLUE-BERT) alcanzó 99,3 % de exactitud y superó a GPT-3.5 y GPT-4 <a class="cita" data-ids="doi:73b51353a0e4e1b0" href="#/documento?p=doi:73b51353a0e4e1b0">(Lee, 2025)</a>. El mismo estudio reporta dificultades con las pistas implícitas del contexto. Un trabajo cuyo resumen no está disponible, titulado *Empowering LLMs for Long-Text Information Extraction in Chinese Legal Documents*, sugiere que la extracción en documentos largos es un problema abierto <a class="cita" data-ids="doi:a4e03dd627dccb47" href="#/documento?p=doi:a4e03dd627dccb47">(Shen et al., 2024)</a>.

El tercer contraste es qué ocupa los nodos. En los grafos chinos e italianos, los nodos son documentos, leyes, palabras clave o conceptos. Ninguno de estos resúmenes pone al instrumento como nodo con relaciones entre instrumentos como aristas *(conexión propuesta)*.

Los trabajos en español aportan dos cosas. La primera es la tesis colombiana, que une codificación asistida por modelos con teoría del cambio institucional. La segunda es el uso desde el Estado: Corpus Viewer, un servicio en producción del gobierno español, aplica modelado de tópicos y análisis de grafos para que el decisor tenga una visión de conjunto <a class="cita" data-ids="src:e321a84ee3af571e" href="#/documento?p=src:e321a84ee3af571e">(Padilla Soler et al., 2019)</a>. Una revisión de 25 estudios sobre políticas de empleo e inclusión advierte tensiones éticas y pide marcos de gobernanza con transparencia y control institucional <a class="cita" data-ids="doi:a33840ffc97014b5" href="#/documento?p=doi:a33840ffc97014b5">(Vallina et al., 2026)</a>.

#### Qué le falta al antecedente más cercano

La tesis de <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">Sánchez Rippe (2026)</a> coincide con el proyecto en país, tipo de documento, horizonte largo, uso de modelos de lenguaje y lectura del cambio por modos. Según su resumen, le faltan cinco piezas para coincidir del todo:

| Elemento del proyecto | En la tesis (según el resumen) |
|---|---|
| Instrumento como nodo | Los 464 instrumentos respaldan codificaciones; la unidad es el fragmento o el cambio |
| Relaciones entre instrumentos como aristas | No se reportan relaciones de habilitación, financiación o dependencia |
| Gobierno como capa unida por el empalme | Usa PND, no informes de empalme |
| Validación por funcionarios y comunidades | Verificación manual, sin participación reportada |
| Medida de fiabilidad del modelo | No se reporta un alfa ni repetición de corridas |

Además, el caso cubre un solo sector, el minero-energético.

> [!IMPORTANT]
> **Conexión propuesta.** Las capas que la tesis cuenta como modos de cambio podrían representarse como capas de una red multicapa (ver la sección 4.6). Cada PND sería una capa y cada instrumento un nodo que persiste, se agrega o desaparece. Reemplazar o complementar los PND con informes de empalme permitiría ubicar el punto exacto de unión entre gobiernos (ver la sección 4.8). El protocolo de estabilidad por estratos ofrece una regla clara para decidir qué extracciones pasan a la validación con funcionarios y comunidades (ver la sección 4.7).

#### Qué aporta y qué no a nuestra pregunta

- **P5 (extracción fiable):** es el aporte más fuerte. Hay medidas, umbrales y un protocolo con número mínimo de corridas <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a>. También hay advertencias serias <a class="cita" data-ids="doi:b3d0d6ed3a9cce32;doi:dc09cf1472277904" href="#/documento?p=doi:b3d0d6ed3a9cce32">(Reiss, 2023; Biggs et al., 2026)</a>. Ninguno de estos resultados proviene de documentos de política: son noticias, reseñas y respuestas de encuestas.
- **P1 (instrumento como unidad):** la tesis colombiana registra instrumentos oficiales a escala <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">(Sánchez Rippe, 2026)</a>. Los trabajos chinos hablan de tipos de instrumentos, pero sus nodos son otros <a class="cita" data-ids="doi:7922ce4fbdec6d96;doi:392df0c34ad7d8f5" href="#/documento?p=doi:7922ce4fbdec6d96">(Wu et al., 2025; Wang y Mai, 2024)</a>.
- **P2 (relaciones):** los grafos legislativos modelan referencias entre leyes y citas entre documentos <a class="cita" data-ids="doi:d0c3166e059032c0;doi:7922ce4fbdec6d96" href="#/documento?p=doi:d0c3166e059032c0">(Colombo et al., 2025; Wu et al., 2025)</a>. No modelan que un instrumento habilite o financie a otro.
- **P3 (cambio entre gobiernos):** la tesis mide modos de cambio plan por plan, sin aislar la transición.
- **P6 y P8:** ningún trabajo valida con participación ni toma el informe de empalme como corpus.

#### En síntesis

Esta corriente ya sabe convertir texto de gobierno en redes y medir cuánto se puede confiar en un modelo que etiqueta; lo que nadie ha hecho, según estos resúmenes, es extraer instrumentos y sus vínculos desde el empalme y someter ese mapa a quienes lo habitan.

### 4.6 Herramientas formales de redes

#### Una calculadora que veía orden en el azar

Durante años, la ecología usó una calculadora muy popular para medir si una comunidad de especies estaba «ordenada». Esa herramienta detectaba orden con demasiada frecuencia en tablas generadas al azar <a class="cita" data-ids="doi:9b0fcac52eeed6f8" href="#/documento?p=doi:9b0fcac52eeed6f8">(Gotelli y Ulrich, 2007)</a>. Su forma de comparar con el azar producía muchos falsos positivos <a class="cita" data-ids="doi:21063cc7f734c42b" href="#/documento?p=doi:21063cc7f734c42b">(Santamarı́a y Rodríguez-Gironés, 2006)</a>. Por eso, dos revisiones de los mismos datos llegaron a conclusiones opuestas: unas tablas parecían muy ordenadas y, a la vez, mostraban especies que se evitaban entre sí <a class="cita" data-ids="doi:9b0fcac52eeed6f8" href="#/documento?p=doi:9b0fcac52eeed6f8">(Gotelli y Ulrich, 2007)</a>. La contradicción se resolvió al cambiar el punto de comparación, no los datos. Esa lección vale para cualquier mapa de instrumentos: un patrón solo significa algo frente a una referencia bien elegida.

#### Qué es: cuatro ideas de la ciencia de redes

Esta corriente reúne trabajos de física, ecología, informática y economía. Comparten una idea: muchos sistemas se describen mejor como redes de piezas conectadas. Un ejemplo con nombre propio es el estudio de la red empresarial de Alemania <a class="cita" data-ids="doi:2accb69fc05bf4bc" href="#/documento?p=doi:2accb69fc05bf4bc">Witte et al. (2018)</a>. Allí, decenas de miles de empresas se conectan por cientos de miles de vínculos de dos tipos: propiedad accionaria y directores compartidos. Los autores muestran que mirar los dos tipos de vínculo a la vez revela patrones invisibles cuando se mira uno solo.

Cuatro conceptos sostienen esta literatura. La tabla los explica sin matemáticas y propone su traducción al mapa de informes de empalme.

| Concepto | Qué es, en palabras sencillas | Traducción al mapa de instrumentos *(conexión propuesta)* |
|---|---|---|
| Red multicapa (*multilayer network*) | Varias redes superpuestas sobre las mismas piezas, cada una con su tipo de vínculo o su momento | Cada gobierno es una capa; el informe de empalme une una capa con la siguiente |
| Red bipartita (*bipartite network*) | Una red con dos clases de piezas, donde los vínculos solo unen piezas de clases distintas | Gobiernos de un lado, instrumentos del otro; el vínculo dice «este gobierno usó este instrumento» |
| Anidamiento (*nestedness*) | Un patrón en que lo que tiene el que menos tiene es un subconjunto de lo que tiene el que más tiene | Los gobiernos con pocos instrumentos usan solo los que también usan los gobiernos con muchos |
| Modelo nulo (*null model*) | Un mundo de referencia generado al azar, con las mismas reglas básicas que los datos, para ver si un patrón supera la casualidad | Mapas simulados con el mismo número de instrumentos por gobierno, para saber si una continuidad es real o esperable |

#### Por qué piensa así

La primera idea es que una sola red no basta. La herramienta clásica, una tabla que dice quién se conecta con quién, no alcanza para redes con varios tipos de vínculo o que cambian en el tiempo <a class="cita" data-ids="src:b23b1fc92035a20d" href="#/documento?p=src:b23b1fc92035a20d">Arenas et al. (2016)</a>. Por eso se propone un marco más general que extiende medidas conocidas, como la centralidad (qué tan conectada está una pieza) o la modularidad (qué tan separada está la red en grupos). Los sistemas reales están interconectados, con dependencias que una red de una sola capa no captura <a class="cita" data-ids="doi:a71e7c409d9b7d65" href="#/documento?p=doi:a71e7c409d9b7d65">(Aleta y Moreno, 2018)</a>.

La segunda idea es que todo patrón se mide contra el azar. Un patrón pequeño, llamado motivo (*motif*), solo interesa si aparece más de lo que aparecería en redes aleatorias parecidas <a class="cita" data-ids="doi:2accb69fc05bf4bc" href="#/documento?p=doi:2accb69fc05bf4bc">(Witte et al., 2018)</a>. Y el azar tiene que respetar lo esencial de los datos. El modelo nulo que conserva los totales de cada fila y cada columna comete menos errores que uno que los ignora <a class="cita" data-ids="doi:9b0fcac52eeed6f8" href="#/documento?p=doi:9b0fcac52eeed6f8">(Gotelli y Ulrich, 2007)</a>.

La tercera idea es que el tiempo complica las redes bipartitas. Cuando una red de dos clases cambia, cada clase puede evolucionar por su lado <a class="cita" data-ids="doi:048998d60a881cf7" href="#/documento?p=doi:048998d60a881cf7">(Hoppe et al., 2014)</a>. Un trabajo modela capas que son versiones incompletas de una red de fondo. En él, un vínculo cuenta si aparece en al menos cierto número de capas <a class="cita" data-ids="doi:ad7a90569cb6008a" href="#/documento?p=doi:ad7a90569cb6008a">(Jiang et al., 2019)</a>.

> [!IMPORTANT]
> **Conexión propuesta.** Esta última imagen se parece al problema del laboratorio. Cada gobierno activaría solo una parte de un repertorio estable de instrumentos. Un instrumento que reaparece en varias capas sería un candidato a continuidad; uno que aparece una sola vez, a novedad o a ruido de extracción. El modelo nulo permitiría distinguir ambos casos.

#### Cómo se usa: cuatro casos

- **Empresas alemanas.** Detectar motivos en dos capas a la vez exigió un modelo nulo que conserva la conexión entre capas <a class="cita" data-ids="doi:2accb69fc05bf4bc" href="#/documento?p=doi:2accb69fc05bf4bc">Witte et al. (2018)</a>. Una de las capas surge de proyectar una red bipartita (empresas y directores). Las empresas financieras aparecen sobrerrepresentadas en los motivos más grandes.
- **Parásitos y errores de clasificación.** Se simularon comunidades de huéspedes y parásitos con dos fallas: muestreo incompleto e identificación errónea de especies <a class="cita" data-ids="doi:d8b191e4d5131221" href="#/documento?p=doi:d8b191e4d5131221">Karvonen et al. (2023)</a>. Las medidas de red fueron más sensibles a la identificación errónea que al muestreo incompleto. Con menos del 70 % de identificación correcta, todas las medidas se alejaron mucho de los valores reales. Con solo el 10 %, la conectancia (la proporción de vínculos posibles que existen) cambió unas 3,2 veces. Aun así, las comunidades mal muestreadas conservaron su forma general frente al azar. Los autores concluyen que la modularidad y el anidamiento sirven como descriptores categóricos («más o menos anidado que el azar»), no como cifras exactas.
- **Complejidad económica.** Esta línea, iniciada por Hidalgo y Hausmann en 2009, parte de una tabla bipartita de países y productos exportados. Un trabajo reciente combina comercio, patentes y publicaciones científicas <a class="cita" data-ids="doi:52222952af47023e" href="#/documento?p=doi:52222952af47023e">Hidalgo et al. (2023)</a>. Las medidas de comercio y patentes juntas explican el crecimiento futuro y la desigualdad. Los países con alta complejidad en las tres dimensiones tienden a emitir menos por unidad de producción.
- **Comunidades en redes bipartitas ruidosas.** Un método bayesiano para encontrar grupos en redes de dos clases funciona mejor que los generales cuando los datos tienen ruido <a class="cita" data-ids="doi:615a2cd4ef991a3c" href="#/documento?p=doi:615a2cd4ef991a3c">Larremore y Yen (2020)</a>. Además, elige el número de grupos sin fijarlo de antemano.

> [!IMPORTANT]
> **Conexión propuesta.** El hallazgo sobre errores de clasificación tiene una consecuencia directa para la extracción automática. Un modelo de lenguaje que etiqueta mal un instrumento, o parte uno en dos, equivale a identificar mal una especie. Ese tipo de error deforma más las medidas que omitir algunos instrumentos. Por eso, la validación con funcionarios debería priorizar la identidad de cada instrumento sobre la exhaustividad. Y el anidamiento del mapa debería reportarse como categoría frente al azar, no como cifra fina.

#### Qué se distingue y qué se discute

La discusión interna más clara es metodológica. Las herramientas para medir anidamiento se corrigen unas a otras. Un algoritmo nuevo mejora el ordenamiento de la tabla y ofrece tres modelos nulos; el tercero rinde mejor <a class="cita" data-ids="doi:21063cc7f734c42b" href="#/documento?p=doi:21063cc7f734c42b">Santamarı́a y Rodríguez-Gironés (2006)</a>. Otro trabajo muestra que la relación entre anidamiento y especies que se evitan cambia de signo según cómo se construyeron las tablas <a class="cita" data-ids="doi:9b0fcac52eeed6f8" href="#/documento?p=doi:9b0fcac52eeed6f8">Gotelli y Ulrich (2007)</a>. La moraleja es que el resultado depende de la referencia elegida.

Otra tensión opone simplificar a conservar las capas. Un trabajo comprime una red multicapa en una sola red agregada para estudiarla <a class="cita" data-ids="doi:44a2c681966ee7a8" href="#/documento?p=doi:44a2c681966ee7a8">(Wang et al., 2024)</a>. Otro trabajo, cuyo resumen no está disponible, se titula *Multilayer network simplification: Approaches, models and methods* <a class="cita" data-ids="doi:19da063bb8ba0961" href="#/documento?p=doi:19da063bb8ba0961">(Tagarelli et al., 2020)</a>. En cambio, el caso alemán muestra que separar los tipos de vínculo revela lo que la agregación oculta <a class="cita" data-ids="doi:2accb69fc05bf4bc" href="#/documento?p=doi:2accb69fc05bf4bc">(Witte et al., 2018)</a>.

Los trabajos son todos en inglés. No aparecen aportes en español, portugués o francés con aparato de redes. El único título sobre Colombia, referido a minería de oro y platino en el Chocó y cuyo resumen no está disponible, no permite saber si usa estas herramientas <a class="cita" data-ids="doi:7a71c7e9ad62a30a" href="#/documento?p=doi:7a71c7e9ad62a30a">(Lara‐Rodríguez, 2020)</a>.

#### Qué aporta y qué no a nuestra pregunta

La aplicación a política pública es casi inexistente. Lo más cercano es un estudio de municipios flamencos que fijan dos impuestos a la vez, en 1992–2004 <a class="cita" data-ids="src:909743432ffe175b" href="#/documento?p=src:909743432ffe175b">Merlevede et al. (2010)</a>. Señala que casi todos los estudios de interacción local miran un solo instrumento. Encuentra que el efecto cruzado entre impuestos de municipios vecinos es siempre negativo. Es una tabla municipio-instrumento, pero sin análisis de red. Otro caso, sobre contenido local en energía eólica en Brasil y Sudáfrica, concluye que ese requisito falla como instrumento aislado <a class="cita" data-ids="src:39150c1a0f356772" href="#/documento?p=src:39150c1a0f356772">(Rennkamp y Westin, 2013)</a>. Eso conecta con las combinaciones de instrumentos (ver la sección 4.4), no con redes formales.

| Sub-pregunta | Aporte | Límite |
|---|---|---|
| P4 Herramientas formales | Lenguaje y métodos para capas, redes bipartitas, anidamiento y modelos nulos | Probados en ecología, empresas y comercio, no en instrumentos |
| P5 Extracción fiable | Evidencia de que los errores de identidad deforman más que los faltantes <a class="cita" data-ids="doi:d8b191e4d5131221" href="#/documento?p=doi:d8b191e4d5131221">(Karvonen et al., 2023)</a> | Evidencia simulada en ecología; no hay pruebas con texto de gobierno |
| P3 Cambio entre gobiernos | Redes bipartitas dinámicas y capas como versiones parciales de un fondo común <a class="cita" data-ids="doi:048998d60a881cf7;doi:ad7a90569cb6008a" href="#/documento?p=doi:048998d60a881cf7">(Hoppe et al., 2014; Jiang et al., 2019)</a> | Ningún trabajo modela el paso de un gobierno a otro |
| P7 Capacidad estatal | La complejidad económica mide capacidades a partir de una matriz <a class="cita" data-ids="doi:52222952af47023e" href="#/documento?p=doi:52222952af47023e">(Hidalgo et al., 2023)</a> | Mide países que exportan, no Estados que gobiernan |

> [!IMPORTANT]
> **Conexión propuesta.** La matriz país-producto de la complejidad económica puede trasladarse a una matriz gobierno-instrumento. Un gobierno que sostiene instrumentos poco frecuentes, además de los comunes, mostraría un repertorio más diverso. Si el mapa resulta anidado frente a un modelo nulo, habría un núcleo común de instrumentos y capas que lo amplían. Esa sería una medida indirecta de capacidad estatal (ver la sección 4.2), que nadie ha probado.

Los estudios de minería de texto sobre documentos de gobierno en Brasil, Alemania y Estados Unidos no usan redes <a class="cita" data-ids="doi:a505cb856fcdfdf2;src:ffdb12626582f1eb;doi:844d1ff0af845ba8" href="#/documento?p=doi:a505cb856fcdfdf2">(Talamini y Dewes, 2012; Talamini et al., 2010; Spanhol Finocchio et al., 2018)</a>. Su lugar está en el texto de gobierno como dato (ver la sección 4.5).

#### En síntesis

Las herramientas están maduras, pero casi nadie ha puesto instrumentos de política en sus nodos; su mejor lección es medir contra el azar y cuidar la identidad de cada pieza.

### 4.7 Coproducción de conocimiento e investigación acción participativa

#### Mucho crédito, poca prueba

La coproducción de conocimiento tiene buena fama. Se le atribuye la capacidad de impulsar transformaciones hacia la sostenibilidad. Sin embargo, <a class="cita" data-ids="doi:0ad245255378a178" href="#/documento?p=doi:0ad245255378a178">Zimmermann et al. (2019)</a> revisaron 31 proyectos transdisciplinarios y señalan que hay poca evidencia empírica de cuánto y cómo lo logra. Una investigación transdisciplinaria es la que integra a la academia con actores no académicos para resolver un problema práctico. La contradicción es útil para nosotros. El laboratorio quiere que funcionarios y comunidades validen un mapa de instrumentos. Antes de prometer esa validación, conviene saber qué se sabe sobre cómo medir su calidad.

#### Qué es esta literatura

La coproducción de conocimiento (*knowledge co-production*) es la colaboración entre actores con saberes distintos para generar conocimiento en común. <a class="cita" data-ids="doi:7e0bf05ee0efef78" href="#/documento?p=doi:7e0bf05ee0efef78">Horcea‐Milcu et al. (2022)</a> la estudian en la bioeconomía circular de Finlandia. Entrevistaron a ministerios, universidades, institutos de investigación y organizaciones de interés. Todos reconocen tres tipos de saber: el lego, el experto y el científico. Pero cada actor los maneja de forma distinta según su papel.

La investigación acción participativa (IAP; *participatory action research*, PAR) es una variante con un compromiso más explícito. Busca que las personas afectadas por un estudio tengan voz en él <a class="cita" data-ids="doi:efd0d12bfb124e4c" href="#/documento?p=doi:efd0d12bfb124e4c">(Thomas y Langhout, 2010)</a>. Sus ciclos pueden incluir definir el problema, diagnosticarlo, diseñar una intervención, aplicarla y evaluarla. Usa encuestas, grupos focales, entrevistas, mapeo comunitario y fotovoz (*Photovoice*), una técnica en la que los participantes documentan su realidad con fotografías <a class="cita" data-ids="doi:efd0d12bfb124e4c" href="#/documento?p=doi:efd0d12bfb124e4c">(Thomas y Langhout, 2010)</a>.

#### Por qué piensa así

La idea central es que el conocimiento no se extrae de las personas, sino que se construye con ellas. <a class="cita" data-ids="doi:efd0d12bfb124e4c" href="#/documento?p=doi:efd0d12bfb124e4c">Thomas y Langhout (2010)</a> lo resumen como investigar *con* los afectados y no solo *para* ellos. Desde esta mirada, investigar y actuar no son pasos separados: forman una praxis, una teoría encarnada en la acción.

Los mismos autores distinguen dos usos de la IAP <a class="cita" data-ids="doi:efd0d12bfb124e4c" href="#/documento?p=doi:efd0d12bfb124e4c">(Thomas y Langhout, 2010)</a>:

- **Como método.** Se usa para mejorar la validez de los datos, a menudo dentro de un enfoque pospositivista. Busca «mejores prácticas» generalizables.
- **Como elección epistemológica.** Parte de que el conocimiento se coconstruye en la relación entre investigador e investigado. Busca «mejores procesos» adaptados a cada contexto, no recetas trasladables.

Esta distinción importa para el laboratorio. Validar un mapa puede significar corregir errores de extracción (método) o reconstruir qué cuenta como instrumento (epistemología) *(conexión propuesta)*.

#### Cómo se evalúa la calidad

El esfuerzo más completo es el de <a class="cita" data-ids="doi:e9fe77158feab994" href="#/documento?p=doi:e9fe77158feab994">Cieszewska et al. (2026)</a>. Probaron un marco de evaluación en cinco casos de soluciones basadas en la naturaleza en Suecia, Noruega, España y Polonia. El marco recorre todo el proceso: desde la negociación del propósito hasta la reflexividad final. Combina coevaluación con los participantes locales y una evaluación reflexiva entre casos. Su herramienta incluye entrevistas, encuestas y cuestionarios de reflexividad.

Su aporte central son once «indicadores catalizadores» de cambio transformador, agrupados en tres esferas y medidos con una puntuación difusa (*fuzzy scoring*), es decir, por grados y no por sí o no <a class="cita" data-ids="doi:e9fe77158feab994" href="#/documento?p=doi:e9fe77158feab994">(Cieszewska et al., 2026)</a>:

| Esfera | Ejemplos de lo que se evalúa |
|---|---|
| Personal | Conciencia de los valores, calidad de las relaciones |
| Política | Participación inclusiva, cambios en la toma de decisiones, agencia |
| Práctica | Diseño equitativo, cuidado socioecológico |

<a class="cita" data-ids="doi:0ad245255378a178" href="#/documento?p=doi:0ad245255378a178">Zimmermann et al. (2019)</a> ofrecen otra vía: identifican tres mecanismos de impacto. Son producir conocimiento para decidir mejor, fomentar el aprendizaje social para la acción colectiva y desarrollar competencias de liderazgo reflexivo. Concluyen que ningún mecanismo es mejor en abstracto; depende de la situación y de la combinación. En salud, <a class="cita" data-ids="doi:152cccdcaf19fa03" href="#/documento?p=doi:152cccdcaf19fa03">Escribano-Ferrer et al. (2017)</a> muestran que la investigación de un centro en Ghana influyó en políticas cuando colaboró con los decisores desde el diseño.

#### Poder, reflexividad y ética

La reflexividad es el examen que el investigador hace de su propia posición y de cómo esta moldea el conocimiento. En esta literatura es una condición de calidad, no un adorno. <a class="cita" data-ids="doi:7bf5b1553ed45b17" href="#/documento?p=doi:7bf5b1553ed45b17">Biekart (2017)</a> trabajó en diálogos de saberes con movimientos sociales de Centroamérica. Concluye que tres rasgos son clave: diálogos bien planificados, reflexividad de quienes facilitan y atención a los problemas de poder.

La ética aparece como un terreno ambiguo. <a class="cita" data-ids="doi:a1c0cba7848be922" href="#/documento?p=doi:a1c0cba7848be922">Sibley et al. (2014)</a> describen tres tensiones en proyectos de IAP con migrantes no autorizados en Estados Unidos:

1. El deseo de responder a la injusticia choca con el privilegio del investigador externo.
2. El «riesgo» tiene varias dimensiones difíciles de definir.
3. La IAP prioriza la identidad colectiva, pero las normas éticas protegen sobre todo a individuos.

<a class="cita" data-ids="doi:24665ee5891f5d3b" href="#/documento?p=doi:24665ee5891f5d3b">Mabetha et al. (2020)</a> trabajaron con 48 actores comunitarios de tres aldeas rurales de Sudáfrica. Los participantes valoraron sistematizar su experiencia y ganar habilidades. Pero las expectativas exigieron un manejo cuidadoso. Los autores sostienen que la participación plena requiere, al final, transferir poder a los más afectados <a class="cita" data-ids="doi:24665ee5891f5d3b" href="#/documento?p=doi:24665ee5891f5d3b">(Mabetha et al., 2020)</a>.

#### El único cruce entre redes y talleres

Un solo trabajo combina análisis de redes con talleres participativos. <a class="cita" data-ids="doi:d7f36bbf7fff8c2e" href="#/documento?p=doi:d7f36bbf7fff8c2e">Taylor y Atkins (2025)</a> convocaron «laboratorios de aprendizaje» (*Learning Labs*) sobre aguas subterráneas en Ciudad del Cabo y Nelson Mandela Bay. Unieron dos métodos: el análisis del metabolismo hídrico urbano, que rastrea flujos físicos de agua, y el análisis de redes de gobernanza. La red mostró muchos actores públicos, privados y civiles, pero fragmentados. Los consultores de geohidrología e ingeniería solían actuar como intermediarios <a class="cita" data-ids="doi:d7f36bbf7fff8c2e" href="#/documento?p=doi:d7f36bbf7fff8c2e">(Taylor y Atkins, 2025)</a>. Los participantes pidieron un lenguaje más claro para que la herramienta fuera accesible.

Este caso confirma la hipótesis del laboratorio. Incluso aquí, los nodos de la red son **actores**, no instrumentos *(conexión propuesta)*.

Otros trabajos ofrecen técnicas de consulta estructurada que podrían adaptarse:

- **Delphi.** <a class="cita" data-ids="doi:07a95cdfce829b13" href="#/documento?p=doi:07a95cdfce829b13">Ludwig et al. (2013)</a> combinaron IAP con un consenso Delphi, que es una consulta en rondas sucesivas hasta acercar opiniones. Participaron 155 personas, entre ellas usuarios, fabricantes, terapeutas y responsables de políticas.
- **Metodología Q.** <a class="cita" data-ids="doi:60818f6f0a5be60d" href="#/documento?p=doi:60818f6f0a5be60d">Macete et al. (2024)</a> la usaron en Mozambique para ordenar preferencias de gobierno, sector privado y sociedad civil. Su objeto fueron los instrumentos de salud pública en la minería. Los resultados abrieron un diálogo de política con ministerios.
- **Triangulación con documentos.** <a class="cita" data-ids="doi:127ff63f517082ad" href="#/documento?p=doi:127ff63f517082ad">Degrande et al. (2021)</a> revisaron leyes y estrategias de Chad y las contrastaron con entrevistas a funcionarios, grupos focales y 100 hogares. Hallaron que no hay política agroforestal específica, pero sí oportunidades dentro de instrumentos existentes.

#### Qué se distingue y qué se discute

El desacuerdo de fondo es entre generalizar y contextualizar. Unos buscan componentes estándar de una IAP de calidad; otros advierten que lo que funciona en un lugar no se traslada sin más <a class="cita" data-ids="doi:efd0d12bfb124e4c" href="#/documento?p=doi:efd0d12bfb124e4c">(Thomas y Langhout, 2010)</a>. <a class="cita" data-ids="doi:7e0bf05ee0efef78" href="#/documento?p=doi:7e0bf05ee0efef78">Horcea‐Milcu et al. (2022)</a> añaden que la colaboración suele depender de proyectos con financiación temporal. Esa dependencia crea vacíos y riesgos en la cooperación entre actores.

Llama la atención una ausencia. La tradición latinoamericana de IAP, asociada a Orlando Fals Borda y al trabajo colombiano de los años setenta, casi no aparece en esta literatura indexada. Lo más cercano es el trabajo de <a class="cita" data-ids="doi:7bf5b1553ed45b17" href="#/documento?p=doi:7bf5b1553ed45b17">Biekart (2017)</a> con movimientos centroamericanos. El único texto en español <a class="cita" data-ids="doi:560a20e1e0c96af7" href="#/documento?p=doi:560a20e1e0c96af7">(Celis et al., 2020)</a> nombra instrumentos colombianos, como la Ley Nacional de Convivencia Escolar, pero es una revisión de programas, no un ejercicio participativo. Para un laboratorio colombiano, esta laguna es una oportunidad: recuperar esa tradición como marco propio *(conexión propuesta)*.

#### Qué aporta y qué no a nuestra pregunta

| Sub-pregunta | Aporte | Límite |
|---|---|---|
| P1 Instrumento como unidad | Varios trabajos hablan de instrumentos <a class="cita" data-ids="doi:127ff63f517082ad;doi:60818f6f0a5be60d" href="#/documento?p=doi:127ff63f517082ad">(Degrande et al., 2021; Macete et al., 2024)</a> | Los tratan como contexto, no como unidad de análisis |
| P4 Herramientas formales | Un cruce de redes y talleres <a class="cita" data-ids="doi:d7f36bbf7fff8c2e" href="#/documento?p=doi:d7f36bbf7fff8c2e">(Taylor y Atkins, 2025)</a> | Red de actores, no de instrumentos |
| P5 Extracción desde texto | Ninguno | Nadie valida datos extraídos por máquina |
| P6 Validación participativa | Indicadores, Delphi, metodología Q, reflexividad | Todo se diseñó para otros objetos |

La corriente responde sobre todo a P6. No dice nada sobre P2, P3, P7 ni P8.

> [!IMPORTANT]
> **Conexión propuesta.** Validar con funcionarios y comunidades un mapa extraído por máquina exigiría al menos cinco piezas. (1) Un propósito negociado desde el inicio: corregir errores o redefinir qué cuenta como instrumento. (2) Una consulta estructurada por rondas, al estilo Delphi o Q, sobre nodos y aristas dudosos. (3) Indicadores de calidad del proceso, adaptados de las tres esferas personal, política y práctica. (4) Reglas éticas para el riesgo de los funcionarios, que validan el trabajo de un gobierno anterior o del propio. (5) Un registro reflexivo de quién corrige qué, para separar el error del procesamiento automático del desacuerdo político. Ninguno de los trabajos revisados ensambla estas piezas.

#### En síntesis

Esta literatura enseña a validar con participación y reflexividad, pero aún no ha puesto esas herramientas al servicio de un mapa de instrumentos.

### 4.8 Transiciones de gobierno y continuidad de las políticas

#### Inestabilidad sin ruptura

Entre 1989 y 2022, India pasó de gobiernos de coalición frágiles a mayorías de un solo partido <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">(Nargis, 2023)</a>. Lo esperable sería que tanta inestabilidad rompiera las políticas. No ocurrió así. La reforma económica iniciada en 1991 persistió bajo gobiernos sucesivos. Y la parálisis más notoria, la del segundo gobierno de la Alianza Progresista Unida (UPA-II, por sus siglas en inglés), llegó sin ningún cambio de gobierno <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">(Nargis, 2023)</a>. Cambiar de gobierno y cambiar de política no son, entonces, la misma cosa.

#### Una pregunta compartida más que un campo

Esta corriente reúne trabajos que se preguntan qué pasa con las políticas cuando cambia quien gobierna. No forma un campo consolidado. Son estudios de caso dispersos, en varios idiomas y sectores, unidos por esa pregunta.

La pregunta aparece en su forma más nítida en el título de <a class="cita" data-ids="src:06d41fbeaa69c8cd" href="#/documento?p=src:06d41fbeaa69c8cd">Holdgrün (2013)</a>: «¿Cambio de gobierno, cambio de política?». El caso es Japón después de 2009, cuando el Partido Democrático de Japón (DPJ, por sus siglas en inglés) llegó al poder. Para dos políticas de igualdad de género, las condiciones parecían igual de favorables: partido progresista, ministros a favor, presión del comité de Naciones Unidas. Los resultados divergieron. El Tercer Plan Básico de Igualdad de Género incorporó medidas nuevas; la reforma del Código Civil fracasó. La explicación propuesta son las divisiones internas del partido de gobierno <a class="cita" data-ids="src:06d41fbeaa69c8cd" href="#/documento?p=src:06d41fbeaa69c8cd">(Holdgrün, 2013)</a>.

#### Por qué una política sobrevive al gobierno que la creó

Tres ideas recorren estos trabajos:

- **El ciclo político es más corto que el de la política.** Una reforma educativa iniciada al comienzo de una administración apenas empieza a implementarse cuando esta termina <a class="cita" data-ids="src:2d80dcbb4bae05f1" href="#/documento?p=src:2d80dcbb4bae05f1">(Limón Luna, 2019)</a>. Sus efectos todavía no se ven.
- **La continuidad depende de anclajes, no de la estabilidad.** Según <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">Nargis (2023)</a>, pesan más la institucionalización, la capacidad administrativa, el respaldo fiscal y el consenso entre partidos que la estabilidad del gobierno.
- **El consenso neutraliza la alternancia.** La alternancia es el relevo en el poder entre partidos o coaliciones distintas. <a class="cita" data-ids="src:4cb0a6cbb4490765" href="#/documento?p=src:4cb0a6cbb4490765">Bolin (2014)</a> anticipaba que en Suecia un cambio de gobierno en 2014 no traería un cambio sustantivo de política, por el consenso entre los partidos mayoritarios.

Un segundo grupo trata la transición misma como objeto de estudio. <a class="cita" data-ids="src:85e26dc8ae0b5ebe" href="#/documento?p=src:85e26dc8ae0b5ebe">Lang y Clinton (1993)</a>, dentro del estudio del Miller Center sobre transiciones presidenciales en Estados Unidos, proponen criterios para medir el éxito de una transición. Discuten la idea común de que el éxito consiste en que el gobierno entrante cumpla todo lo que prometió.

<a class="cita" data-ids="src:8fd5d9b761d0d433" href="#/documento?p=src:8fd5d9b761d0d433">Rúčka (2026)</a> sienta las bases para estudiar de forma sistemática la transición del ejecutivo en la República Checa. Su caso es una reforma de la evaluación de impacto regulatorio (*regulatory impact assessment*). La reforma estaba en consulta entre ministerios cuando se posesionó el tercer gobierno de Andrej Babiš, el 15 de diciembre de 2025. El trabajo examina los mecanismos, actores y factores institucionales que moldean cómo pasan las agendas del gobierno saliente al entrante.

#### Casos a favor y en contra del cambio

| Trabajo | Caso | ¿El cambio de gobierno cambió la política? |
|---|---|---|
| <a class="cita" data-ids="src:4cb0a6cbb4490765" href="#/documento?p=src:4cb0a6cbb4490765">(Bolin, 2014)</a> | Suecia, elecciones de 2014 | No se esperaba: consenso entre partidos |
| <a class="cita" data-ids="doi:c053af042c69e48e" href="#/documento?p=doi:c053af042c69e48e">(Spire, 2001)</a> | Francia, retención de extranjeros en espera de expulsión | No: la medida se mantuvo tras sucesivas alternancias |
| <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">(Nargis, 2023)</a> | India, 1989–2022 | En general no: la reforma de 1991 persistió |
| <a class="cita" data-ids="src:06d41fbeaa69c8cd" href="#/documento?p=src:06d41fbeaa69c8cd">(Holdgrün, 2013)</a> | Japón, igualdad de género desde 2009 | Mixto: un plan cambió, el Código Civil no |
| <a class="cita" data-ids="src:39d3a5999439d4b2" href="#/documento?p=src:39d3a5999439d4b2">(Berger, 2015)</a> | Francia, seguridad vial y motociclistas desde 1972 | Parcial: la oposición organizada inclinó el rumbo según las alternancias |
| <a class="cita" data-ids="doi:a26df68b3bbda00d" href="#/documento?p=doi:a26df68b3bbda00d">(Tisdall et al., 2010)</a> | Escocia, política de infancia desde 1997 | Sí, junto con la descentralización política (*devolution*) |
| <a class="cita" data-ids="doi:81d914432b1900c2" href="#/documento?p=doi:81d914432b1900c2">(Aguiar, 2020)</a> | Brasil, educación, 2016–2020 | Sí: interrupción, supresión y redirección |

El caso francés de la retención muestra una forma de persistencia que no es simple inercia. A fines de los años setenta, el proyecto provocó indignación en la oposición y en parte de la derecha. En veinte años, su banalización y su mantenimiento a través de las alternancias lo volvieron consensual <a class="cita" data-ids="doi:c053af042c69e48e" href="#/documento?p=doi:c053af042c69e48e">(Spire, 2001)</a>. Esto dialoga con el cambio institucional gradual de la sección 4.3: un instrumento puede sobrevivir porque deja de verse como opción política *(conexión propuesta)*.

En el extremo opuesto está Brasil. Tras el *impeachment* de Dilma Rousseff en 2016, nuevas coaliciones interrumpieron, suprimieron y redireccionaron políticas en curso desde 2002 <a class="cita" data-ids="doi:81d914432b1900c2" href="#/documento?p=doi:81d914432b1900c2">(Aguiar, 2020)</a>. El símbolo es la Enmienda Constitucional 95/2016, que limita el gasto público por veinte años. Esa enmienda condiciona las metas del Plan Nacional de Educación 2014–2024. Bajo Jair Bolsonaro pasaron cuatro ministros por la cartera de educación. El texto, que presenta una sección temática con una postura crítica explícita, lo lee como falta de continuidad de las políticas prioritarias <a class="cita" data-ids="doi:81d914432b1900c2" href="#/documento?p=doi:81d914432b1900c2">(Aguiar, 2020)</a>.

#### La discontinuidad como diagnóstico latinoamericano

Los trabajos en español y portugués tratan la continuidad de otra manera. Menos como pregunta empírica, más como un problema conocido que hay que corregir.

- En Perú, entre 2005 y 2014, la economía creció y la cobertura financiera en salud aumentó. Aun así persistió «la poca continuidad de las políticas de salud» <a class="cita" data-ids="src:598bc268f43d4a92" href="#/documento?p=src:598bc268f43d4a92">(Fuentes y Ricardo, 2017)</a>. El estudio se basa en trece entrevistas, entre ellas a ministros y viceministros.
- Una revisión bibliográfica presenta el déficit de continuidad como un reto para los «gobiernos de turno» de la región <a class="cita" data-ids="src:b6834d04302f2054" href="#/documento?p=src:b6834d04302f2054">(Florenciañez Cabrera, 2021)</a>.
- Una comparación con Finlandia identifica la continuidad de las políticas educativas como factor de éxito, frente a las limitaciones estructurales de Paraguay <a class="cita" data-ids="src:f5cd8dc32f3551ec" href="#/documento?p=src:f5cd8dc32f3551ec">(Ramón Pacher et al., 2021)</a>.
- <a class="cita" data-ids="src:2d80dcbb4bae05f1" href="#/documento?p=src:2d80dcbb4bae05f1">Limón Luna (2019)</a> propone un remedio: la cooperación internacional como intermediario imparcial, fuera de la estructura del gobierno. La razón es que la transición choca con conflictos de intereses y alineamientos políticos.

En portugués aparece además una categoría propia, la continuidad administrativa (*continuidade administrativa*), usada para mirar un programa municipal a lo largo de varias gestiones <a class="cita" data-ids="src:3ac491c8110b0821" href="#/documento?p=src:3ac491c8110b0821">(Cornieri, 2011)</a>. Estos trabajos nombran bien el problema. Pocos lo miden de forma sistemática.

#### Existir no es funcionar

Que un instrumento sobreviva a la alternancia no dice si funciona. En Santo André (Brasil), el programa de recolección selectiva de residuos existe desde 1998 <a class="cita" data-ids="src:3ac491c8110b0821" href="#/documento?p=src:3ac491c8110b0821">(Cornieri, 2011)</a>. Cubre puerta a puerta el 100 % del área urbana. Aun así, desvía menos del 3 % de los residuos del relleno sanitario. No tiene acciones de monitoreo ni de evaluación. La conclusión del autor: tener recolección selectiva no significa solo ofrecer el servicio <a class="cita" data-ids="src:3ac491c8110b0821" href="#/documento?p=src:3ac491c8110b0821">(Cornieri, 2011)</a>.

El patrón se repite. En Perú, más financiamiento no significó más acceso a la atención de salud <a class="cita" data-ids="src:598bc268f43d4a92" href="#/documento?p=src:598bc268f43d4a92">(Fuentes y Ricardo, 2017)</a>. En Medellín, entre 2018 y 2023, se consolidaron instrumentos como el Plan «En Plural» y la Gerencia de Diversidades <a class="cita" data-ids="src:18f7f0dac6504c4e" href="#/documento?p=src:18f7f0dac6504c4e">(Ospina Jaramillo, 2026)</a>. Pero la articulación entre sectores es débil, hay discontinuidad política y la sostenibilidad financiera es escasa. La fragmentación limita la efectividad de la «Ruta Diversa» <a class="cita" data-ids="src:18f7f0dac6504c4e" href="#/documento?p=src:18f7f0dac6504c4e">(Ospina Jaramillo, 2026)</a>.

> [!IMPORTANT]
> **Conexión propuesta.** El mapa de instrumentos debe separar la presencia de un nodo de su funcionamiento. Un instrumento que reaparece en todas las capas puede ser un cascarón vacío. Cada nodo podría llevar, por capa, atributos distintos: existe, opera, tiene evidencia de resultados. Las tres categorías de <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">Nargis (2023)</a> (continuidad, modificación, interrupción) servirían para etiquetar el paso de un instrumento de una capa a la siguiente.

#### Los años de transición dejan huella fiscal

<a class="cita" data-ids="src:e902fdd48dfa2b02" href="#/documento?p=src:e902fdd48dfa2b02">Costa et al. (2009)</a> analizan 764 municipios de Minas Gerais entre 1995 y 2007. Evalúan la Ley de Responsabilidad Fiscal (LRF), con énfasis en los años de transición de gobierno. La ley tuvo efectos positivos en el superávit y en el cumplimiento de los límites de endeudamiento. Pero en los años de transición subieron, en promedio, el gasto en inversión y en personal. También subieron la deuda activa y los «restos a pagar»: obligaciones comprometidas que pasan sin pagar al ejercicio siguiente. Los autores lo leen como una cultura de los alcaldes en su último año, aunque atenuada <a class="cita" data-ids="src:e902fdd48dfa2b02" href="#/documento?p=src:e902fdd48dfa2b02">(Costa et al., 2009)</a>.

Los restos a pagar son, literalmente, una carga que una capa transfiere a la siguiente. En el mapa serían un vínculo entre capas con valor monetario *(conexión propuesta)*.

#### Qué aporta y qué no a nuestra pregunta

- **P3 (cambio entre gobiernos).** Es el aporte más directo. Ofrece casos a favor y en contra, y factores que explican la continuidad. Pero la unidad es la «política» o la «reforma», no el instrumento. Ningún trabajo ofrece un método para leer el cambio instrumento por instrumento.
- **P8 (empalme o transición como corpus u objeto).** <a class="cita" data-ids="src:85e26dc8ae0b5ebe" href="#/documento?p=src:85e26dc8ae0b5ebe">Lang y Clinton (1993)</a> y <a class="cita" data-ids="src:8fd5d9b761d0d433" href="#/documento?p=src:8fd5d9b761d0d433">Rúčka (2026)</a> tratan la transición como objeto. El segundo es el más cercano: estudia cómo una agenda concreta pasa de un gobierno a otro. Sin embargo, **ningún trabajo de esta literatura indexada usa el informe de empalme colombiano como corpus**. Tampoco usa como dato ningún documento equivalente de entrega entre gobiernos. Esto no prueba que no exista. La búsqueda cubrió literatura indexada; guías oficiales, informes de entidades públicas, tesis y documentos de trabajo pueden haberlo hecho. Confirmarlo exige una búsqueda dirigida en literatura gris.
- **P1 y P2 (instrumento como unidad; relaciones entre instrumentos).** El estudio de Medellín nombra instrumentos, pero pone a los actores en los nodos: las Mesas LGBTI son nodos comunitarios y la Gerencia actúa como intermediaria (*broker*) <a class="cita" data-ids="src:18f7f0dac6504c4e" href="#/documento?p=src:18f7f0dac6504c4e">(Ospina Jaramillo, 2026)</a>. Es coherente con la hipótesis del laboratorio (ver la sección 4.1). No hay teoría de vínculos entre instrumentos.
- **P7 (capacidad estatal).** La capacidad administrativa aparece como condición de la continuidad <a class="cita" data-ids="doi:faa9dc06ccc291d7" href="#/documento?p=doi:faa9dc06ccc291d7">(Nargis, 2023)</a>, un puente con la sección 4.2.
- **P4 a P6.** No hay herramientas formales ni extracción desde texto. La cartografía social usada en Medellín <a class="cita" data-ids="src:18f7f0dac6504c4e" href="#/documento?p=src:18f7f0dac6504c4e">(Ospina Jaramillo, 2026)</a> y el intermediario imparcial de <a class="cita" data-ids="src:2d80dcbb4bae05f1" href="#/documento?p=src:2d80dcbb4bae05f1">Limón Luna (2019)</a> sugieren formas de validación externa *(conexión propuesta)*.

#### En síntesis

Esta literatura muestra que la alternancia no determina la suerte de una política, y que sobrevivir no es funcionar; pero nadie en ella ha leído el empalme como un mapa de instrumentos.

## 5. Lo que dicen juntas

### Cada pregunta tiene su dueña

![Figura 7](figuras/f4_corriente_pregunta.png)

*Figura 7. Número de trabajos útiles de cada corriente que informan cada sub-pregunta (P1 a P8, ver la sección 1). Más oscuro, más trabajos. Un guion indica cero. La asignación de cada trabajo a las sub-preguntas la generó el modelo de lenguaje y no ha sido verificada por el equipo.*

La Figura 7 tiene una forma casi diagonal. Cada sub-pregunta tiene una corriente que la responde y pocas más. Los instrumentos responden P1 y P2. Las herramientas formales responden P4. El texto como dato responde P5. La coproducción responde P6. La capacidad estatal responde P7. Las transiciones responden P8. Solo una columna está repartida: P3, el cambio entre gobiernos, que cuatro corrientes tocan.

Esa forma tiene una consecuencia práctica. Para armar la propuesta del laboratorio no basta con leer una literatura: hay que unir ocho que casi no se citan entre sí (Figura 4).

Para ordenar qué aporta cada una, este documento toma una idea de la teoría de la información: la descomposición parcial de la información (*partial information decomposition*), propuesta por Williams y Beer (2010). Esa teoría separa lo que varias fuentes dicen sobre un mismo objeto en tres partes: lo que todas repiten, lo que solo una aporta y lo que aparece únicamente al combinarlas. Aquí se usa como analogía para ordenar ideas, no como cálculo. Se le agrega una cuarta parte: dónde chocan las fuentes.

### Lo que se repite

Cuando varias corrientes llegan a la misma idea por caminos distintos, esa idea es sólida. Cuatro ideas se repiten:

| Idea | Corrientes que la sostienen | Ejemplo |
|---|---|---|
| Un cambio de gobierno no produce por sí solo un cambio de política. Lo habitual es agregar capas sin quitar las viejas | Cambio institucional (4.3), transiciones (4.8), capacidad (4.2), texto como dato (4.5) | La Cámara de los Lores cambió con tres gobiernos y nunca se abolió <a class="cita" data-ids="doi:ae8e881118ab3ed7" href="#/documento?p=doi:ae8e881118ab3ed7">(Mahoney y Thelen, 2009)</a>. En la política minero-energética colombiana, casi nueve de cada diez cambios agregaron capas <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">(Sánchez Rippe, 2026)</a> |
| Que un instrumento exista no significa que funcione | Capacidad (4.2), transiciones (4.8), instrumentos (4.4) | En Santo André, la recolección selectiva cubre toda la ciudad y desvía menos del 3 % de los residuos <a class="cita" data-ids="src:3ac491c8110b0821" href="#/documento?p=src:3ac491c8110b0821">(Cornieri, 2011)</a>. Estados con baja capacidad promulgan muchas regulaciones <a class="cita" data-ids="doi:8829c8b6bd579e14" href="#/documento?p=doi:8829c8b6bd579e14">(Chowdhury, 2022)</a> |
| Los instrumentos interactúan: el efecto de uno depende de los otros | Instrumentos (4.4), herramientas formales (4.6) | La compra pública de alimentos se refuerza o se socava según los instrumentos que la acompañan <a class="cita" data-ids="doi:473e3b5f070cf906" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022)</a>. Los municipios flamencos que fijan dos impuestos muestran efectos cruzados <a class="cita" data-ids="src:909743432ffe175b" href="#/documento?p=src:909743432ffe175b">(Merlevede et al., 2010)</a> |
| Las redes de política ponen actores en los nodos | Redes de política (4.1), coproducción (4.7), transiciones (4.8) | Incluso cuando parte de documentos de gobierno, la red de Haidian pone actores en los nodos <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">(Villadsen et al., 2026)</a>. Lo mismo ocurre en Ciudad del Cabo <a class="cita" data-ids="doi:d7f36bbf7fff8c2e" href="#/documento?p=doi:d7f36bbf7fff8c2e">(Taylor y Atkins, 2025)</a> y en Medellín <a class="cita" data-ids="src:18f7f0dac6504c4e" href="#/documento?p=src:18f7f0dac6504c4e">(Ospina Jaramillo, 2026)</a> |

La primera idea es la más fuerte, porque la sostienen cuatro corrientes. Para el laboratorio es una buena noticia. Que los gobiernos apilen instrumentos más de lo que los reemplazan está bien documentado. El mapa puede partir de ese supuesto en lugar de tener que probarlo.

### Lo que solo una corriente aporta

Algunas piezas de la propuesta solo están en una literatura. Si esa literatura no se lee, la pieza falta.

- **Los tipos de relación entre instrumentos** (refuerzo, socavamiento, complementariedad, desplazamiento) solo están en la literatura de combinaciones de instrumentos <a class="cita" data-ids="doi:473e3b5f070cf906;doi:0874f737e35afec7" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022; Gouveia y Bessa, 2022)</a>. Es la única teoría disponible para las aristas del mapa.
- **La regla para confiar en un modelo de lenguaje** solo está en el texto como dato. Repetir corridas, medir el acuerdo entre ellas y enviar a revisión humana los casos inestables <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a>.
- **La advertencia sobre los errores de identidad** solo está en las herramientas formales. Etiquetar mal una pieza deforma más las medidas de una red que omitir piezas <a class="cita" data-ids="doi:d8b191e4d5131221" href="#/documento?p=doi:d8b191e4d5131221">(Karvonen et al., 2023)</a>.
- **Los indicadores para evaluar un proceso participativo** solo están en la coproducción <a class="cita" data-ids="doi:e9fe77158feab994" href="#/documento?p=doi:e9fe77158feab994">(Cieszewska et al., 2026)</a>.
- **La transición como objeto de estudio** solo está en la literatura de transiciones <a class="cita" data-ids="src:8fd5d9b761d0d433;src:85e26dc8ae0b5ebe" href="#/documento?p=src:8fd5d9b761d0d433">(Rúčka, 2026; Lang y Clinton, 1993)</a>.

Los bloques en otros idiomas también aportan lo suyo:

- **Portugués y español.** La (des)continuidad administrativa como problema de gestión, con casos en Brasil y Perú <a class="cita" data-ids="doi:81d914432b1900c2;src:598bc268f43d4a92" href="#/documento?p=doi:81d914432b1900c2">(Aguiar, 2020; Fuentes y Ricardo, 2017)</a>. También la estabilidad del servidor público como garantía de continuidad <a class="cita" data-ids="doi:ed3da44cbd2869c5" href="#/documento?p=doi:ed3da44cbd2869c5">(Ferreira y Vailate, 2020)</a>.
- **Francés.** El instrumento como dispositivo que restringe y reparte responsabilidades, no como herramienta neutra <a class="cita" data-ids="doi:0145816a551fcb79;doi:f9973da60ba2391d" href="#/documento?p=doi:0145816a551fcb79">(Bart y Ravinet, 2011; Dedieu y Jouzel, 2020)</a>.

### Lo que aparece al cruzarlas

Las ideas de este apartado no están en ningún trabajo. Aparecen al poner dos o más corrientes una al lado de la otra.

> [!IMPORTANT]
> **Conexión propuesta.** Las cuatro combinaciones siguientes son propuestas de este documento. Los trabajos citados sostienen cada pieza por separado, no la combinación.

![Diagrama 3](figuras/diagrama-3.svg)

*Figura 8. Cuatro cruces propuestos entre corrientes. A la izquierda, las corrientes que se combinan (con su número de sección); a la derecha, la idea que aparece al combinarlas. Fuente: elaboración de este documento.*

**Primer cruce: relaciones con tipo como capas.** La literatura de instrumentos sabe nombrar relaciones (sección 4.4). La de redes sabe representar varios tipos de relación a la vez, con una capa por tipo (sección 4.6). Juntas permiten un mapa donde «financia», «habilita» y «depende de» son capas distintas sobre los mismos instrumentos <a class="cita" data-ids="doi:473e3b5f070cf906;src:b23b1fc92035a20d;doi:2accb69fc05bf4bc" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022; Arenas et al., 2016; Witte et al., 2018)</a>.

**Segundo cruce: los modos de cambio como movimientos en la red.** Los cuatro modos de cambio institucional pueden leerse como operaciones entre capas (sección 4.3):

| Modo de cambio | Qué se vería en el mapa |
|---|---|
| Estratificación (*layering*) | Aparece un instrumento nuevo y los viejos siguen |
| Desplazamiento (*displacement*) | Desaparece un instrumento y otro ocupa sus relaciones |
| Conversión (*conversion*) | El instrumento sigue, pero cambian sus relaciones o su propósito declarado |
| Deriva (*drift*) | El instrumento sigue igual mientras cambia lo que lo rodea |

La tesis colombiana sobre Planes Nacionales de Desarrollo ya mide estos modos plan por plan <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">(Sánchez Rippe, 2026)</a>. El cruce agrega dos cosas: las relaciones entre instrumentos y el informe de empalme como punto exacto del paso de un gobierno al siguiente.

**Tercer cruce: validar donde el modelo duda.** El protocolo de estabilidad divide los casos en tres grupos: el modelo coincide consigo mismo, coincide a medias o no coincide <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">(Hsu y Hsu, 2026)</a>. Los casos del último grupo son el lugar natural para la validación con funcionarios y comunidades. Así la participación deja de ser un complemento y se vuelve parte del método. Su calidad puede evaluarse con los indicadores de la coproducción <a class="cita" data-ids="doi:e9fe77158feab994" href="#/documento?p=doi:e9fe77158feab994">(Cieszewska et al., 2026)</a>.

**Cuarto cruce: la capacidad como forma del mapa.** La capacidad estatal no se mide contando instrumentos (sección 4.2). Pero la forma del mapa podría decir algo sobre ella: un núcleo de instrumentos que sobrevive a varios gobiernos, la densidad de sus relaciones o el anidamiento de los repertorios. Esa lectura exige comparar con un modelo de referencia al azar <a class="cita" data-ids="doi:9b0fcac52eeed6f8" href="#/documento?p=doi:9b0fcac52eeed6f8">(Gotelli y Ulrich, 2007)</a>. También exige separar la existencia de un instrumento de su funcionamiento <a class="cita" data-ids="src:3ac491c8110b0821" href="#/documento?p=src:3ac491c8110b0821">(Cornieri, 2011)</a>.

### Dónde chocan

Las tensiones no se resuelven en este documento. Se muestran porque cada una obliga al laboratorio a tomar una decisión.

**1. ¿Qué es una relación entre instrumentos?**

- *Una posición:* lo que se puede observar. Dos instrumentos se relacionan si aparecen en el mismo texto <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026)</a>.
- *La otra:* lo que tiene sentido para la política. La relación es una interacción sustantiva que identifica alguien que conoce el sector <a class="cita" data-ids="doi:473e3b5f070cf906;doi:0874f737e35afec7" href="#/documento?p=doi:473e3b5f070cf906">(Barling y Parsons, 2022; Gouveia y Bessa, 2022)</a>.
- *Decisión para el laboratorio:* es la tensión central del proyecto. La aparición conjunta se extrae fácil; la dependencia es lo que importa. Conviene registrar ambas y medir cuánto se parecen *(conexión propuesta)*.

**2. ¿Qué es un instrumento?**

- *Una posición:* una herramienta técnica que se puede clasificar con categorías generales <a class="cita" data-ids="doi:f6a75354df33c1a7;doi:d05da8d35e4bf836" href="#/documento?p=doi:f6a75354df33c1a7">(Hood, 2007; Medeiros y Ollaik, 2011)</a>.
- *La otra:* un dispositivo político, que restringe, cambia de sentido cuando los actores se lo apropian y reparte responsabilidades <a class="cita" data-ids="doi:0145816a551fcb79;doi:d6e57ab11436695c;doi:68152ce60094b1f9" href="#/documento?p=doi:0145816a551fcb79">(Bart y Ravinet, 2011; Archipavas, 2017; Ruano Ibarra, 2017)</a>.
- *Decisión para el laboratorio:* definir si el mapa describe la eficacia del Estado o su orden político.

**3. ¿El instrumento depende de la capacidad, o la crea?**

- *Una posición:* sin capacidad previa, la norma es letra muerta <a class="cita" data-ids="doi:f424155d2b2fa13a;doi:6415e80d8240d98e" href="#/documento?p=doi:f424155d2b2fa13a">(Santos et al., 2023; Agboola, 2026)</a>.
- *La otra:* algunos instrumentos construyen capacidad o la sustituyen <a class="cita" data-ids="doi:8829c8b6bd579e14;doi:abd50720f09696ed" href="#/documento?p=doi:8829c8b6bd579e14">(Chowdhury, 2022; Ferreira et al., 2014)</a>.
- *Decisión para el laboratorio:* cualquier lectura de capacidad desde el mapa necesita un modelo de esa doble vía.

**4. ¿La alternancia produce discontinuidad?**

- *Una posición:* sí. Brasil después de 2016 interrumpió, suprimió y redirigió políticas <a class="cita" data-ids="doi:81d914432b1900c2" href="#/documento?p=doi:81d914432b1900c2">(Aguiar, 2020)</a>.
- *La otra:* no necesariamente. Pesan más el consenso y la institucionalización <a class="cita" data-ids="src:4cb0a6cbb4490765;doi:faa9dc06ccc291d7;doi:c053af042c69e48e" href="#/documento?p=src:4cb0a6cbb4490765">(Bolin, 2014; Nargis, 2023; Spire, 2001)</a>.
- *Decisión para el laboratorio:* esta es la pregunta empírica que los informes de empalme pueden responder.

**5. ¿Cuánto confiar en el modelo de lenguaje?**

- *Una posición:* con un libro de códigos y varias corridas agrupadas, el acuerdo es alto <a class="cita" data-ids="doi:5674ceaa6e1c710b;doi:46e7221ff665c93f" href="#/documento?p=doi:5674ceaa6e1c710b">(Razak et al., 2025; Hsu y Hsu, 2026)</a>.
- *La otra:* sin supervisión, el resultado puede no alcanzar los umbrales científicos <a class="cita" data-ids="doi:b3d0d6ed3a9cce32;doi:dc09cf1472277904" href="#/documento?p=doi:b3d0d6ed3a9cce32">(Reiss, 2023; Biggs et al., 2026)</a>.
- *Decisión para el laboratorio:* adoptar un protocolo con corridas repetidas, una medida de acuerdo y revisión de los casos inestables.

**6. ¿Para qué se valida?**

- *Una posición:* para llegar a un consenso entre actores distintos <a class="cita" data-ids="doi:07a95cdfce829b13" href="#/documento?p=doi:07a95cdfce829b13">(Ludwig et al., 2013)</a>.
- *La otra:* para transferir poder y reconocer asimetrías <a class="cita" data-ids="doi:24665ee5891f5d3b;doi:a1c0cba7848be922" href="#/documento?p=doi:24665ee5891f5d3b">(Mabetha et al., 2020; Sibley et al., 2014)</a>.
- *Decisión para el laboratorio:* decidir si la validación busca acuerdo sobre el mapa o espacio para disputarlo.

### Los trabajos más cercanos

| Trabajo | Instrumento como nodo | Relaciones entre instrumentos | Extracción automática | Validación participativa | Paso entre gobiernos |
|---|---|---|---|---|---|
| <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">Han et al. (2026)</a>, redes de instrumentos en China | Sí | Parcial: aparición conjunta | Sí: 13.841 textos | No | Parcial: redes por año |
| <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">Sánchez Rippe (2026)</a>, Planes Nacionales de Desarrollo | Parcial: 464 instrumentos codificados | No | Sí: con verificación manual | No | Parcial: por plan |
| <a class="cita" data-ids="doi:d2c25838cbf2d635" href="#/documento?p=doi:d2c25838cbf2d635">Wang et al. (2026)</a>, eficiencia energética en Tianjin | Sí | Parcial | No | No | Parcial: por fases |
| <a class="cita" data-ids="doi:473e3b5f070cf906" href="#/documento?p=doi:473e3b5f070cf906">Barling y Parsons (2022)</a>, compra pública de alimentos | Sí | Sí: refuerzo y socavamiento | No | No | No |
| <a class="cita" data-ids="doi:42b32a27e09c1edc" href="#/documento?p=doi:42b32a27e09c1edc">Villadsen et al. (2026)</a>, red multiplex en Haidian | No: actores | No | Parcial: desde documentos | No | No |
| <a class="cita" data-ids="doi:d0c3166e059032c0" href="#/documento?p=doi:d0c3166e059032c0">Colombo et al. (2025)</a>, legislación italiana | No: leyes | Sí: referencias entre leyes | Sí | No | No |
| <a class="cita" data-ids="src:8fd5d9b761d0d433" href="#/documento?p=src:8fd5d9b761d0d433">Rúčka (2026)</a>, transición en la República Checa | No | No | No | No | Sí: como objeto |

*Tabla. Distancia entre los trabajos más cercanos y la propuesta del laboratorio, según sus resúmenes.*

Ninguna fila tiene «Sí» en todas las columnas. La columna de validación participativa está vacía. Las columnas de instrumento como nodo y de extracción automática ya tienen antecedentes de 2025 y 2026. Esas piezas, por separado, dejan de ser nuevas.

## 6. Lo que queda abierto

### El hueco, con números

En el catálogo, los trabajos que cruzan instrumentos con análisis de redes son 258. Los trabajos sobre redes de política son 14.765. Por cada cien trabajos de redes de política hay menos de dos que ponen instrumentos en la red. Los trabajos que cruzan extracción automática con instrumentos de política son 59, casi todos de 2022 en adelante.

La lectura de los resúmenes afina esa cifra. El hueco no está en cada pieza, sino en su combinación:

| Pieza de la propuesta | Estado en la literatura indexada |
|---|---|
| El instrumento como unidad de análisis | Establecido |
| El instrumento como nodo de una red, extraído de textos oficiales | Antecedente reciente (China, 2026) |
| Extracción de instrumentos con modelos de lenguaje en documentos colombianos | Antecedente reciente (tesis, 2026) |
| Relaciones de dependencia con tipo entre instrumentos | Sin antecedentes |
| Gobiernos como capas unidas por el informe de empalme | Sin antecedentes |
| El informe de empalme como corpus | Sin antecedentes indexados |
| Validación participativa de un mapa extraído por máquina | Sin antecedentes |

### Dónde puede aportar el laboratorio

> [!IMPORTANT]
> **Conexión propuesta.** El aporte del laboratorio no sería «poner instrumentos en una red» ni «extraer con modelos de lenguaje». Ya hay trabajos que lo hacen. El aporte sería la combinación de cuatro piezas sin antecedentes: (1) relaciones de dependencia con tipo entre instrumentos; (2) el informe de empalme como unión entre capas de gobierno; (3) los modos de cambio leídos como movimientos en la red; y (4) una validación participativa dirigida a los casos donde el modelo duda.

![Diagrama 4](figuras/diagrama-4.svg)

*Figura 9. Propuesta de ciclo de validación. La revisión participativa se concentra en los casos inestables. El registro separa los errores de la extracción de los desacuerdos políticos. Fuente: elaboración de este documento, adaptada del protocolo de estabilidad de <a class="cita" data-ids="doi:46e7221ff665c93f" href="#/documento?p=doi:46e7221ff665c93f">Hsu y Hsu (2026)</a> y del marco de evaluación de <a class="cita" data-ids="doi:e9fe77158feab994" href="#/documento?p=doi:e9fe77158feab994">Cieszewska et al. (2026)</a>.*

## 7. Límites

- **Solo resúmenes.** Ningún trabajo se leyó en el original. Una de cada seis fichas se basó solo en el título; esos trabajos aparecen como indicios, nunca como evidencia. Todo está pendiente de cotejo.
- **Lo que el catálogo no ve.** OpenAlex registra mal las referencias en español y portugués (Figura 3). Casi no indexa la literatura gris sobre empalmes: guías oficiales, informes de entidades públicas, tesis no publicadas. **Que algo no aparezca aquí no prueba que no exista.**
- **Ruido.** El modelo marcó como ajenos a la pregunta cerca de tres de cada diez trabajos de la muestra. Abundan sobre todo en las herramientas formales, por términos como «complejidad económica» usados en econometría.
- **Decisiones interpretativas.** Agrupar 19 comunidades en ocho corrientes fue una decisión del equipo. Asignar la unidad de análisis y las sub-preguntas de cada trabajo fue una salida del modelo, sin verificar.
- **Sin doble codificación.** Ninguna ficha se generó dos veces ni la revisó una persona. Aplicar a este documento el mismo protocolo de fiabilidad que el laboratorio propone para los informes de empalme sería coherente.
- **Libros fuera.** Las obras canónicas son casi siempre libros: Hood (1983), Lascoumes y Le Galès (2004), Mahoney y Thelen (2010), Mann (1984). Los libros entran mal a una red de citas. Se mencionan como marco, sin atribuirles detalles.

## 8. Próximos pasos

| Prioridad | Acción | Por qué |
|---|---|---|
| Alta | Leer completa la tesis sobre Planes Nacionales de Desarrollo <a class="cita" data-ids="src:a8c4153b0f80308d" href="#/documento?p=src:a8c4153b0f80308d">(Sánchez Rippe, 2026)</a> y contactar a su autor | Es el antecedente más cercano, en el mismo país y con documentos parecidos |
| Alta | Leer completo el trabajo de redes de instrumentos en China <a class="cita" data-ids="doi:11e694e1d13ca2d3" href="#/documento?p=doi:11e694e1d13ca2d3">(Han et al., 2026)</a> y seguir sus referencias | Define la tensión entre aparición conjunta y dependencia |
| Media | Buscar a mano la literatura gris sobre empalmes: Departamento Nacional de Planeación, Función Pública, Procuraduría, SciELO, Redalyc, repositorios universitarios | Confirmar si el vacío de la sub-pregunta P8 es real |
| Media | Probar la extracción en tres informes de empalme con corridas repetidas y medida de acuerdo | Poner a prueba el tercer cruce con datos propios |
| Baja | Cotejar con el original cada afirmación de este documento sobre un trabajo citado | Convertir el borrador en un estado del arte revisado |

## Autoría y uso de inteligencia artificial

**Autoría.** Equipo del laboratorio de cocreación sobre empalmes de gobierno en Colombia. *(Nombres pendientes.)*

**Contribuciones.**

- *Conceptualización:* el equipo definió la pregunta, las ocho sub-preguntas y la hipótesis.
- *Metodología:* el equipo diseñó la arquitectura de búsqueda en ocho bloques, decidió priorizar el español y los vacíos regionales y aprobó cada paso.
- *Curaduría de datos:* pendiente. Las fichas no han sido revisadas por una persona.
- *Revisión:* pendiente. Nadie ha revisado todavía este borrador ni ha cotejado las fuentes.

**Uso de inteligencia artificial.**

- Un modelo de lenguaje (Claude Opus 5.5, de Anthropic) generó propuestas de corrección de las ecuaciones de búsqueda, que el equipo aprobó. También generó el borrador de todo el texto: las ocho secciones de la sección 4, a partir de los resúmenes de cada corriente, y el resto del documento. Además produjo el código de las figuras.
- Otro modelo de lenguaje (Claude Sonnet 5.5, de Anthropic) generó una ficha por cada uno de los 288 resúmenes. Cada ficha incluye problema, tesis, método, unidad de análisis, sub-preguntas que informa y una marca de pertinencia.
- Programas deterministas, sin modelos de lenguaje, hicieron la búsqueda en OpenAlex, la red de citas, la detección de comunidades, la muestra y las figuras.
- El equipo decidió qué buscar, cómo agrupar las comunidades y qué priorizar. Ninguna decisión sobre el contenido final está tomada hasta que el equipo revise el texto.

## Referencias

Obras canónicas mencionadas como marco (no revisadas en este mapeo):

- Hood, C. (1983). *The Tools of Government*. Macmillan.
- Lascoumes, P. y Le Galès, P. (dirs.) (2004). *Gouverner par les instruments*. Presses de Sciences Po.
- Mahoney, J. y Thelen, K. (eds.) (2010). *Explaining Institutional Change: Ambiguity, Agency, and Power*. Cambridge University Press.
- Mann, M. (1984). The autonomous power of the state: its origins, mechanisms and results. *European Journal of Sociology*, 25(2), 185–213.
- Williams, P. L. y Beer, R. D. (2010). Nonnegative decomposition of multivariate information. *arXiv*:1004.2515.

Trabajos revisados a partir de su resumen (pendientes de cotejo):

- <span class="ref" id="ref-doi-6415e80d8240d98e" data-ids="doi:6415e80d8240d98e"></span>Agboola, O. (2026). Bureaucratic Capacity and Public Policy Implementation in Nigeria: Institutional Constraints and Administrative Responses. https://doi.org/10.5281/zenodo.23105826
- <span class="ref" id="ref-doi-81d914432b1900c2" data-ids="doi:81d914432b1900c2"></span>Aguiar, M. Â. (2020). Políticas de educação em questão: retrocessos, desafios e perspectivas. https://doi.org/10.22420/rde.v14i30.1255
- <span class="ref" id="ref-src-4d6097cd6f30e5c4" data-ids="src:4d6097cd6f30e5c4"></span>Alberto, B. y Paz Noguera, B. A. (2016). Innovación en el diseño de políticas públicas: formalización bayesiana de process tracing aplicada a la política de regalías en Colombia. https://openalex.org/W2613358266
- <span class="ref" id="ref-doi-0aae5bd6da3fdb8b" data-ids="doi:0aae5bd6da3fdb8b"></span>Alejo Monroy, E. C. (2020). Unraveling the weaves of the fiber : emergent features in the traditional knowledge of an Amazonian palm. https://doi.org/10.11144/javeriana.10554.21158
- <span class="ref" id="ref-doi-a71e7c409d9b7d65" data-ids="doi:a71e7c409d9b7d65"></span>Aleta, A. y Moreno, Y. (2018). Multilayer Networks in a Nutshell. https://doi.org/10.1146/annurev-conmatphys-031218-013259
- <span class="ref" id="ref-src-21a2b193776cf8b4" data-ids="src:21a2b193776cf8b4"></span>Araujo, F. C. (2006). Ordenamento das finanças públicas e as condições fiscais dos estados brasileiros. https://openalex.org/W2124165183
- <span class="ref" id="ref-doi-a68e3246d4fc5aaa" data-ids="doi:a68e3246d4fc5aaa"></span>Araujo, V. (2017). Mecanismos de alinhamento de preferências em governos multipartidários: controle de políticas públicas no presidencialismo brasileiro. https://doi.org/10.1590/1807-01912017232429
- <span class="ref" id="ref-doi-eb949cfadeac74b8" data-ids="doi:eb949cfadeac74b8"></span>Araújo, J. M. y Ferreira, M. A. M. (2023). ANÁLISE DAS CAPACIDADES ESTATAIS NO ENFRENTAMENTO DA PANDEMIA DA COVID-19 NO BRASIL. https://doi.org/10.1590/1413-2311.387.126639
- <span class="ref" id="ref-doi-d6e57ab11436695c" data-ids="doi:d6e57ab11436695c"></span>Archipavas, J. A. N. (2017). Instrumentos de ação pública: um estudo no Vale do Ribeira a partir do CONSAD e do CODIVAR. https://doi.org/10.11606/d.106.2017.tde-10042017-215226
- <span class="ref" id="ref-src-b23b1fc92035a20d" data-ids="src:b23b1fc92035a20d"></span>Arenas, A., Cozzo, E., De Domenico, M., Gómez, S., Kivelä, M. y Moreno, Y. (2016). Mathematical formulation of multilayer networks. https://openalex.org/W3102201777
- <span class="ref" id="ref-src-fa42454f8afb0920" data-ids="src:fa42454f8afb0920"></span>Avimael, C. y Ceballos, V. (2012). Modernización del estado y la propiedad explicativa de las redes de política pública. https://openalex.org/W2788893643
- <span class="ref" id="ref-doi-9af35961cd767da5" data-ids="doi:9af35961cd767da5"></span>Azevedo Moulin, C. S. (2024). Deforestation between capacity building and policy dismantling: a socio-legal interpretation of the Action Plan for Prevention and Control of Deforestation in the Brazilian Amazon, 2004-2022. https://doi.org/10.11606/t.2.2024.tde-15042024-155853
- <span class="ref" id="ref-doi-473e3b5f070cf906" data-ids="doi:473e3b5f070cf906"></span>Barling, D. y Parsons, K. (2022). Identifying the Policy Instrument Interactions to Enable the Public Procurement of Sustainable Food. https://doi.org/10.3390/agriculture12040506
- <span class="ref" id="ref-doi-0145816a551fcb79" data-ids="doi:0145816a551fcb79"></span>Bart, Jean-Yves y Ravinet, P. (2011). La coordination européenne « à la bolognaise ». https://doi.org/10.3917/rfsp.611.0023
- <span class="ref" id="ref-src-39d3a5999439d4b2" data-ids="src:39d3a5999439d4b2"></span>Berger, Denis (2015). Motorcyclists facing road safety policies in France and Europe : guilty of being vulnerable. https://openalex.org/W7134387154
- <span class="ref" id="ref-doi-a5782f1725e50b2c" data-ids="doi:a5782f1725e50b2c"></span>Besley, T. y Persson, T. (2007). The Origins of State Capacity: Property Rights, Taxation, and Politics. https://doi.org/10.3386/w13028
- <span class="ref" id="ref-doi-c2a00009e416c207" data-ids="doi:c2a00009e416c207"></span>Bezerra, C. P. (2019). OS SENTIDOS DA PARTICIPAÇÃO PARA O PARTIDO DOS TRABALHADORES (1980-2016). https://doi.org/10.1590/3410016/2019
- <span class="ref" id="ref-doi-8eb09dfd1c8560cc" data-ids="doi:8eb09dfd1c8560cc"></span>Bick, E. (2016). Institutional layering, displacement, and policy change: The evolution of civic service in Israel. https://doi.org/10.1177/0952076715624272
- <span class="ref" id="ref-doi-7bf5b1553ed45b17" data-ids="doi:7bf5b1553ed45b17"></span>Biekart, K. (2017). Contributing to Civic Innovation through Participatory Action Research. https://doi.org/10.31637/epsir.17-1.3
- <span class="ref" id="ref-doi-dc09cf1472277904" data-ids="doi:dc09cf1472277904"></span>Biggs, A., Pierce, B., Barry, E. y Dong, T. (2026). From Narrative to Numbers: Evaluating Large Language Models for Ordinal Qualitative Coding of Likert-Type Responses (Preprint). https://doi.org/10.2196/preprints.98538
- <span class="ref" id="ref-src-4cb0a6cbb4490765" data-ids="src:4cb0a6cbb4490765"></span>Bolin, N. (2014). The 2014 Swedish election will result in a change of government, but not in a substantive change of policy. https://openalex.org/W651423216
- <span class="ref" id="ref-doi-3064601ae61b4a39" data-ids="doi:3064601ae61b4a39"></span>Cadena Inostroza, C., Cruz Jiménez, G., Zizumbo Villarreal, L. y Esquivel Ríos, S. (2014). El turismo como instrumento de política ambiental en el Santuario de la Mariposa Monarca El Rosario. https://doi.org/10.22136/est00201433
- <span class="ref" id="ref-doi-d855688ca1b507a3" data-ids="doi:d855688ca1b507a3"></span>Cadena Inostroza, C., El Colegio Mexiquense, A.C, Cruz Jiménez, G. y de México, U. A. E. (2018). El inicio de Ixtapan de la Sal como emporio turístico. https://doi.org/10.47557/pkys8544
- <span class="ref" id="ref-doi-9e20221ff86c053b" data-ids="doi:9e20221ff86c053b"></span>Calderón Ramírez, D. R. y Frey, K. (2022). Redes y gobernanza del riesgo de desastre en Bogotá, Colombia. https://doi.org/10.15446/rcdg.v31n1.88049
- <span class="ref" id="ref-src-f09eeec5c24230e5" data-ids="src:f09eeec5c24230e5"></span>Carolina Morales, D. (2013). Corte Constitucional Y Cambios En La Política Pública De Atención a La Población Desplazada Por La Violencia: Una Mirada Al Activismo Judicial Desde El Enfoque Institucional (Constitutional Court and the Changes in Public Policy of Attention to Displaced Population by Violence: A Glance at the Judicial Activism from the Institutional Approach). https://openalex.org/W2194799
- <span class="ref" id="ref-doi-560a20e1e0c96af7" data-ids="doi:560a20e1e0c96af7"></span>Celis, J., Rangel, L. y Pineda, P. (2020). Prevenir el alcoholismo desde los colegios : componentes y evidencia de programas de prevención. https://doi.org/10.17151/rlee.2020.16.1.7
- <span class="ref" id="ref-doi-8829c8b6bd579e14" data-ids="doi:8829c8b6bd579e14"></span>Chowdhury, A. (2022). Regulation and state capacity. https://doi.org/10.1177/10434631221130850
- <span class="ref" id="ref-doi-e9fe77158feab994" data-ids="doi:e9fe77158feab994"></span>Cieszewska, A., Hestad, D., Enström, E., Hochachka, G., Dannevig, H. y Ek, H. T. (2026). Evaluating knowledge co-production for transformative change. https://doi.org/10.21203/rs.3.rs-10128679/v1
- <span class="ref" id="ref-doi-d0c3166e059032c0" data-ids="doi:d0c3166e059032c0"></span>Colombo, A., Bernasconi, A. y Ceri, S. (2025). An LLM-assisted ETL pipeline to build a high-quality knowledge graph of the Italian legislation. https://doi.org/10.1016/j.ipm.2025.104082
- <span class="ref" id="ref-src-3ac491c8110b0821" data-ids="src:3ac491c8110b0821"></span>Cornieri, M. G. (2011). Municipal program of selective waste collection in Santo André SP: a policy cycle study. https://openalex.org/W7120299164
- <span class="ref" id="ref-src-e902fdd48dfa2b02" data-ids="src:e902fdd48dfa2b02"></span>Costa, A. D., Costa, D. M. D., Teixeira, L. D. L. y Faroni, W. (2009). Impacto da Lei de Responsabilidade Fiscal sobre a situação econômico-financeira dos municípios mineiros. https://openalex.org/W2201119388
- <span class="ref" id="ref-doi-7bc82e3c0bf6e853" data-ids="doi:7bc82e3c0bf6e853"></span>Cremades, Á. (2026). Las negociaciones de paz como coyuntura crítica: los procesos de cambio de la inteligencia colombiana a través del institucionalismo histórico. https://doi.org/10.29375/01240781.5698
- <span class="ref" id="ref-doi-35722177f7217aa4" data-ids="doi:35722177f7217aa4"></span>Daugbjerg, C. y Fawcett, P. (2012). Explaining Governance Outcomes: Epistemology, Network Governance and Policy Network Analysis. https://doi.org/10.1111/j.1478-9302.2012.00257.x
- <span class="ref" id="ref-src-cff639c69003b72c" data-ids="src:cff639c69003b72c"></span>de Souza, C. M. (2015). Bureaucratic Capacity in Brazil and Argentina: When Politics Makes the Difference. https://openalex.org/W2417722940
- <span class="ref" id="ref-doi-f9973da60ba2391d" data-ids="doi:f9973da60ba2391d"></span>Dedieu, F. y Jouzel, J. (2020). La domestication de l’épidémiologie. https://doi.org/10.3917/gap.202.0015
- <span class="ref" id="ref-doi-127ff63f517082ad" data-ids="doi:127ff63f517082ad"></span>Degrande, A., Kamdem, C. B. y Foundjem-Tita, D. (2021). National and International Policies and Policy Instruments in the Development of Agroforestry in Chad. https://doi.org/10.3390/su13169200
- <span class="ref" id="ref-doi-152cccdcaf19fa03" data-ids="doi:152cccdcaf19fa03"></span>Escribano-Ferrer, B., Webster, J. y Gyapong, M. (2017). Assessing the impact of health research on health policies: a study of the Dodowa Health Research Centre, Ghana. https://doi.org/10.1186/s12913-017-2383-0
- <span class="ref" id="ref-doi-abd50720f09696ed" data-ids="doi:abd50720f09696ed"></span>Ferreira, A. M., Teixeira, M. A. C. y Loureiro, M. R. (2014). Desenvolvendo capacidades estatais: conflitos e articulação de interesses no projeto de Integração do Rio São Francisco. https://doi.org/10.21527/2237-6453.2014.28.5-36
- <span class="ref" id="ref-doi-ed3da44cbd2869c5" data-ids="doi:ed3da44cbd2869c5"></span>Ferreira, S. y Vailate, W. (2020). instituto da estabilidade do servidor público efetivo como instrumento para a qualidade, continuidade e efetividade do serviço público. https://doi.org/10.24302/acaddir.v2.2869
- <span class="ref" id="ref-src-b6834d04302f2054" data-ids="src:b6834d04302f2054"></span>Florenciañez Cabrera, L. R. (2021). Déficit en la continuidad de Políticas Públicas y su impacto en la Administración Pública. https://openalex.org/W3175063006
- <span class="ref" id="ref-doi-c7ebfbba6aba9a9e" data-ids="doi:c7ebfbba6aba9a9e"></span>Freitas, C. S., Avelino, D. P. y Sampaio, R. C. (2023). TD 2848 - Proposta de análise tecnopolítica das inovações democráticas. https://doi.org/10.38116/td2848
- <span class="ref" id="ref-src-598bc268f43d4a92" data-ids="src:598bc268f43d4a92"></span>Fuentes, C. y Ricardo, W. (2017). Evolución del sistema de salud de Perú: buenas prácticas y desafíos en su construcción. Década 2005-2014. https://openalex.org/W2776365395
- <span class="ref" id="ref-src-cec620c7c73914a9" data-ids="src:cec620c7c73914a9"></span>Gomide, A. Á., Silva, F. S. y Pires, R. R. C. (2014). Capacidades estatais e políticas públicas : passado, presente e futuro da ação governamental para o desenvolvimento. https://openalex.org/W396891981
- <span class="ref" id="ref-doi-9b0fcac52eeed6f8" data-ids="doi:9b0fcac52eeed6f8"></span>Gotelli, N. y Ulrich, W. (2007). Disentangling community patterns of nestedness and species co‐occurrence. https://doi.org/10.1111/j.2007.0030-1299.16173.x
- <span class="ref" id="ref-doi-0874f737e35afec7" data-ids="doi:0874f737e35afec7"></span>Gouveia, J. P. y Bessa, S. (2022). A framework for policy mix analysis: assessing energy poverty policies. https://doi.org/10.1080/21606544.2022.2153744
- <span class="ref" id="ref-src-58fdf96a79eaa777" data-ids="src:58fdf96a79eaa777"></span>Gómez Vargas, A. B., Pérez Figueroa, D. y Quintero Marín, S. (2023). Línea base para el diseño analítico y metodológico de un observatorio de conflictos rurales : instituciones, cambio institucional y acción colectiva vistas desde el institucionalismo histórico, el análisis cognitivo de políticas públicas y el análisis de redes. https://openalex.org/W7206877701
- <span class="ref" id="ref-doi-11e694e1d13ca2d3" data-ids="doi:11e694e1d13ca2d3"></span>Han, B., Han, D., Liu, J., Liu, M., Guo, X. y Wu, Y. (2026). Unpacking Policy–Instrument Mixes: An Exponential Random Graph Model Analysis of China’s Urban Public Safety Policy. https://doi.org/10.3390/systems14091171
- <span class="ref" id="ref-doi-5bc4d586100e93b6" data-ids="doi:5bc4d586100e93b6"></span>Hanson, J. y Sigman, R. (2021). Leviathan’s Latent Dimensions: Measuring State Capacity for Comparative Political Research. https://doi.org/10.1086/715066
- <span class="ref" id="ref-doi-52222952af47023e" data-ids="doi:52222952af47023e"></span>Hidalgo, C., Koch, P. y Stojkoski, V. (2023). Multidimensional economic complexity and inclusive green growth. https://doi.org/10.1038/s43247-023-00770-0
- <span class="ref" id="ref-doi-bc8046d35e26676c" data-ids="doi:bc8046d35e26676c"></span>Hofisi, C. y Lamidi, K. O. (2026). BRIDGING THE IMPLEMENTATION GAP: BUREAUCRATIC CAPACITY AND PUBLIC SERVICE DELIVERY IN SOUTH AFRICAN CONTEXT. https://doi.org/10.69778/2710-0073/2026/7.3/a7
- <span class="ref" id="ref-src-06d41fbeaa69c8cd" data-ids="src:06d41fbeaa69c8cd"></span>Holdgrün, P. S. (2013). Government Change, Policy Change? Gender Equality Policies in Japan since 2009. https://openalex.org/W7212088121
- <span class="ref" id="ref-doi-f6a75354df33c1a7" data-ids="doi:f6a75354df33c1a7"></span>Hood, C. (2007). Intellectual Obsolescence and Intellectual Makeovers: Reflections on the Tools of Government after Two Decades. https://doi.org/10.1111/j.1468-0491.2007.00347.x
- <span class="ref" id="ref-doi-048998d60a881cf7" data-ids="doi:048998d60a881cf7"></span>Hoppe, U., Steinert, L., Göhnert, T. y Hecking, T. (2014). Incremental Clustering of Dynamic Bipartite Networks. https://doi.org/10.1109/enic.2014.15
- <span class="ref" id="ref-doi-7e0bf05ee0efef78" data-ids="doi:7e0bf05ee0efef78"></span>Horcea‐Milcu, A., Matthies, B., D’Amato, D., Korhonen‐Kurki, K. y Lyytikainen (2022). Circular bioeconomy: Actors and dynamics of knowledge co-production in Finland. https://doi.org/10.1016/j.forpol.2022.102820
- <span class="ref" id="ref-doi-46e7221ff665c93f" data-ids="doi:46e7221ff665c93f"></span>Hsu, H. y Hsu, M. (2026). Semantic stability protocol: intercoder reliability for zero-shot classification via AI coders. https://doi.org/10.1007/s11135-026-02832-9
- <span class="ref" id="ref-doi-633533f697f093a3" data-ids="doi:633533f697f093a3"></span>Jenkins‐Smith, H. y Sabatier, P. (1994). Evaluating the Advocacy Coalition Framework. https://doi.org/10.1017/s0143814x00007431
- <span class="ref" id="ref-doi-ad7a90569cb6008a" data-ids="doi:ad7a90569cb6008a"></span>Jiang, B., Towsley, D., Nain, P. y Guha, S. (2019). On a Class of Stochastic Multilayer Networks. https://doi.org/10.1145/3308809.3308871
- <span class="ref" id="ref-doi-562dcee4d449c2c6" data-ids="doi:562dcee4d449c2c6"></span>Kalla et al. (2026). CRUDE OIL DISCOVERY AND ECONOMIC DEVELOPMENT IN GHANA (2015-2025). https://doi.org/10.5281/zenodo.19087151
- <span class="ref" id="ref-doi-d8b191e4d5131221" data-ids="doi:d8b191e4d5131221"></span>Karvonen, A., Llopis‐Belenguer, C., Blasco‐Costa, I., Balbuena, J. A., Jokela, J. y Sarabeev, V. L. (2023). Sensitivity of bipartite network analyses to incomplete sampling and taxonomic uncertainty. https://doi.org/10.1002/ecy.3974
- <span class="ref" id="ref-doi-c99c1d672cf362b6" data-ids="doi:c99c1d672cf362b6"></span>Kenawas, Y. (2023). The irony of Indonesia's democracy: The rise of dynastic politics in the post-Suharto era. https://doi.org/10.1177/20578911231195970
- <span class="ref" id="ref-doi-c739af14f1cb3e7c" data-ids="doi:c739af14f1cb3e7c"></span>Khan, A., Honig, D. y Naritomi, J. (2025). State capacity. https://doi.org/10.31389/lsepress.tlc.q
- <span class="ref" id="ref-doi-8c077d7b80d03211" data-ids="doi:8c077d7b80d03211"></span>Klijn, E. y Koppenjan, J. (2000). PUBLIC MANAGEMENT AND POLICY NETWORKS: Foundations of a network approach to governance. https://doi.org/10.1080/146166700411201
- <span class="ref" id="ref-doi-e1fd3b8b43c00292" data-ids="doi:e1fd3b8b43c00292"></span>Kumar, M. J. (2013). The 2008 National Security Council Transition: Providing Continuity in a Bipartisan Environment. https://doi.org/10.1111/psq.12043
- <span class="ref" id="ref-src-85e26dc8ae0b5ebe" data-ids="src:85e26dc8ae0b5ebe"></span>Lang, D. G. y Clinton, D. (1993). What Makes a Successful Transition. https://openalex.org/W598958556
- <span class="ref" id="ref-doi-7a71c7e9ad62a30a" data-ids="doi:7a71c7e9ad62a30a"></span>Lara‐Rodríguez, J. S. (2020). How institutions foster the informal side of the economy: Gold and platinum mining in Chocó, Colombia. https://doi.org/10.1016/j.resourpol.2020.101582
- <span class="ref" id="ref-doi-615a2cd4ef991a3c" data-ids="doi:615a2cd4ef991a3c"></span>Larremore, D. y Yen, T. (2020). Community detection in bipartite networks with stochastic block models. https://doi.org/10.1103/physreve.102.032309
- <span class="ref" id="ref-doi-bcc98acbd54199cf" data-ids="doi:bcc98acbd54199cf"></span>Lavalle, A. G., Sanchez, B. R., Carlos, E., Rodrigues, F. P., Szwako, J. y Dowbor, M. (2023). Falando de institucionalização e movimentos sociais: usos, vantagens e limites da abordagem de encaixes institucionais e domínios de agência. https://doi.org/10.5007/2175-7984.2022.e89703
- <span class="ref" id="ref-doi-73b51353a0e4e1b0" data-ids="doi:73b51353a0e4e1b0"></span>Lee, J. (2025). Legal text classification in Korean sexual offense cases: from traditional machine learning to large language models with XAI insights. https://doi.org/10.1007/s10506-025-09454-w
- <span class="ref" id="ref-src-2d80dcbb4bae05f1" data-ids="src:2d80dcbb4bae05f1"></span>Limón Luna, C. L. (2019). La cooperación internacional, una estrategia para garantizar la calidad y continuidad de políticas educativas. https://openalex.org/W3036595002
- <span class="ref" id="ref-src-a7d1d662b9f375f6" data-ids="src:a7d1d662b9f375f6"></span>Llorente Martínez, E. (2021). La territorialización de la Política Pública Nacional de Envejecimiento y Vejez (PPNEV) en el municipio de San Vicente Ferrer análisis del periodo 2007-2020. https://openalex.org/W7206756964
- <span class="ref" id="ref-doi-bbdbaef3512d2a42" data-ids="doi:bbdbaef3512d2a42"></span>Lockwood, M. (2015). Creating protective space for innovation in electricity distribution networks in Great Britain: The politics of institutional change. https://doi.org/10.1016/j.eist.2015.05.007
- <span class="ref" id="ref-doi-07a95cdfce829b13" data-ids="doi:07a95cdfce829b13"></span>Ludwig, F. M., Ito, M. y Plummer, T. (2013). Participatory Action Research to Determine Essential Elements of a Wheelchair Assessment. https://doi.org/10.46743/1540-580x/2013.1459
- <span class="ref" id="ref-doi-24665ee5891f5d3b" data-ids="doi:24665ee5891f5d3b"></span>Mabetha, D., Hove, J., Kahn, K., D’Ambruoso, L., der Merwe, M. y Oladeinde, O. (2020). Building cooperative learning to address alcohol and other drug abuse in Mpumalanga, South Africa: a participatory action research process. https://doi.org/10.1080/16549716.2020.1726722
- <span class="ref" id="ref-doi-60818f6f0a5be60d" data-ids="doi:60818f6f0a5be60d"></span>Macete, E., Brugger, F., Cossa, H., Proksik, J. y Chavane, L. (2024). Using Q‐methodology for policy research and stakeholder engagement to strengthen public health in large‐scale mining in Mozambique. https://doi.org/10.1002/sd.3175
- <span class="ref" id="ref-doi-ae8e881118ab3ed7" data-ids="doi:ae8e881118ab3ed7"></span>Mahoney, J. y Thelen, K. (2009). A Theory of Gradual Institutional Change. https://doi.org/10.1017/cbo9780511806414.003
- <span class="ref" id="ref-doi-c66d28bf346b35f9" data-ids="doi:c66d28bf346b35f9"></span>Makino, R. (2015). Bancos multilaterais de desenvolvimento e capacidade estatal : o BID, o Brasil e a Argentina. https://doi.org/10.26512/2015.04.t.19164
- <span class="ref" id="ref-doi-53d3d416deb42d74" data-ids="doi:53d3d416deb42d74"></span>Mansilla, G., Instituto del Conurbano-Universidad Nacional de General Sarmiento (Buenos Aires, Argentina), Leandro Agoff, S. y Universidad Nacional de General Sarmiento (UNGS). Buenos Aires, Argentina (2019). Formación universitaria en Administración Pública y capacidades burocráticas en Argentina (1990-2017). https://doi.org/10.22191/gobernar/vol3/iss4/2
- <span class="ref" id="ref-doi-73a9ce437986e03a" data-ids="doi:73a9ce437986e03a"></span>Marenco, A. (2017). Burocracias Profissionais Ampliam Capacidade Estatal para Implementar Políticas? Governos, Burocratas e Legislação em Municípios Brasileiros. https://doi.org/10.1590/001152582017141
- <span class="ref" id="ref-doi-462c422ebb0e415f" data-ids="doi:462c422ebb0e415f"></span>Martínez, A. (2026). Policy–technology coevolution in electromobility: three national trajectories in China, the United States, and Japan. https://doi.org/10.1080/25741292.2026.2650224
- <span class="ref" id="ref-doi-a4ee34c74e9a91b2" data-ids="doi:a4ee34c74e9a91b2"></span>Martínez Espinoza, M. I. (2026). ¿La ley es suficiente para el bienestar social? Idoneidad normativa (corte 2025) y capacidades estatales en Chiapas (2016-2024). https://doi.org/10.22201/cimsur.18704115e.2026.v21.851
- <span class="ref" id="ref-src-1127d2fcff516780" data-ids="src:1127d2fcff516780"></span>Martínez Vásquez (2016). El cambio institucional en la política pública patrimonial. https://openalex.org/W2611833106
- <span class="ref" id="ref-doi-d05da8d35e4bf836" data-ids="doi:d05da8d35e4bf836"></span>Medeiros, J. J. y Ollaik, L. G. (2011). Instrumentos governamentais: reflexões para uma agenda de pesquisas sobre implementação de políticas públicas no Brasil. https://doi.org/10.1590/s0034-76122011000600015
- <span class="ref" id="ref-src-909743432ffe175b" data-ids="src:909743432ffe175b"></span>Merlevede, B., Parys, S. V. y Verbeke, T. (2010). Local Tax Interaction with multiple tax instruments: evidence from Flemish municipalities. https://openalex.org/W1535327754
- <span class="ref" id="ref-doi-c9928834965dac81" data-ids="doi:c9928834965dac81"></span>Mesa Salamanca, C. A., Ortiz Guerrero, C. E., Patricia Rodríguez, C., Llanez Anaya, H. F. y Márquez Mendoza, M. A. (2024). Gobernanza multinivel y descentralización en la planificación territorial: Análisis de desarrollo sostenible en García Rovira. https://doi.org/10.15446/bitacora.v34n2.113139
- <span class="ref" id="ref-doi-ad64a06afacb0b5a" data-ids="doi:ad64a06afacb0b5a"></span>Miranda, G. L. (2017). Serviço de Acolhimento Institucional para Crianças e Adolescentes: feedback effects, inflexões e desafios atuais. https://doi.org/10.1590/0034-7612160485
- <span class="ref" id="ref-doi-d70e872afc9c111b" data-ids="doi:d70e872afc9c111b"></span>Mockshell, J. y B, R. (2020). Who has the better story? On the narrative foundations of agricultural development dichotomies. https://doi.org/10.1016/j.worlddev.2020.105043
- <span class="ref" id="ref-src-a097f8a763fd4e7c" data-ids="src:a097f8a763fd4e7c"></span>Monteiro (2016). Trayectoria y cambios de dirección en las políticas públicas: análisis de la reforma del sistema sanitario brasileño (1975-2015). https://openalex.org/W2762808167
- <span class="ref" id="ref-doi-faa9dc06ccc291d7" data-ids="doi:faa9dc06ccc291d7"></span>Nargis, A. A. (2023). THE IMPACT OF POLITICAL INSTABILITY ON PUBLIC POLICY CONTINUITY: A LONGITUDINAL STUDY OF INDIA. https://doi.org/10.67145/kuey.v29i2.12236
- <span class="ref" id="ref-src-18f7f0dac6504c4e" data-ids="src:18f7f0dac6504c4e"></span>Ospina Jaramillo, K. A. (2026). Análisis de las relaciones entre los actores que intervienen en la construcción de Políticas Públicas para la Seguridad e integridad de la población LGBTI en el Distrito de Medellín. https://openalex.org/W7207330273
- <span class="ref" id="ref-doi-301665ab08546d92" data-ids="doi:301665ab08546d92"></span>Oteng-Abayie, E. F., Novignon, J. y Arhin, K. (2023). Effects of healthcare financing policy tools on health system efficiency: Evidence from sub-Saharan Africa. https://doi.org/10.1016/j.heliyon.2023.e20573
- <span class="ref" id="ref-src-e321a84ee3af571e" data-ids="src:e321a84ee3af571e"></span>Padilla Soler, A., Pérez Fernández, D., Samy, D., Arenas García, J. y Soledad Gómez, V. (2019). Corpus Viewer: una plataforma basada en PLN y Aprendizaje Automático para diseño e implementación de política pública. https://openalex.org/W2981067305
- <span class="ref" id="ref-doi-3b0fdeaee9347327" data-ids="doi:3b0fdeaee9347327"></span>Pierre, J. (2012). La politique publique des conditions d’accès à l’encadrement sportif en France : vers une nouvelle gouvernance au tournant du XXIe siècle. https://doi.org/10.70675/6dea3befzc96bz439cz98e0z150e58a6c57f
- <span class="ref" id="ref-doi-625f11e585f70044" data-ids="doi:625f11e585f70044"></span>Procopiuck, M. (2015). ESTRATÉGIAS EM REDES DE POLÍTICAS E EM ARRANJOS DE GOVERNANÇA MULTINÍVEL: UM OLHAR SOB A PERSPECTIVA DA TEORIA DA PRÁTICA. https://doi.org/10.17058/redes.v20i1.3532
- <span class="ref" id="ref-doi-d64e9bd1b445ed06" data-ids="doi:d64e9bd1b445ed06"></span>Ramelli, F. L. A. (2023). Capacidades estatais no Brasil. https://doi.org/10.36704/ppp.v18i33.8036
- <span class="ref" id="ref-src-f5cd8dc32f3551ec" data-ids="src:f5cd8dc32f3551ec"></span>Ramón Pacher, J., Pereira Antúnez, L. M. T. y Chenú Morales, R. L. (2021). EL MODELO EDUCATIVO FINLANDÉS: LECCIONES PARA EL SISTEMA EDUCATIVO PARAGUAYO AL 2018. https://openalex.org/W7215218454
- <span class="ref" id="ref-doi-5674ceaa6e1c710b" data-ids="doi:5674ceaa6e1c710b"></span>Razak, F. A., Sulaiman, M. H. y Muda, N. (2025). Analyzing Patient Complaints in Web-Based Reviews of Private Hospitals in Selangor, Malaysia, Using Large Language Model–Assisted Content Analysis: Mixed Methods Study. https://doi.org/10.2196/69075
- <span class="ref" id="ref-doi-b3d0d6ed3a9cce32" data-ids="doi:b3d0d6ed3a9cce32"></span>Reiss, M. (2023). Testing the Reliability of ChatGPT for Text Annotation and Classification: A Cautionary Remark. https://doi.org/10.31219/osf.io/rvy5p
- <span class="ref" id="ref-src-39150c1a0f356772" data-ids="src:39150c1a0f356772"></span>Rennkamp, B. y Westin, F. F. (2013). Feito no Brasil? Made in South Africa? Boosting technological development through local content requirements in the wind energy industry. https://openalex.org/W2265040906
- <span class="ref" id="ref-doi-4ede9633f7cb025b" data-ids="doi:4ede9633f7cb025b"></span>Resh, W. (2014). Appointee–Careerist Relations in the Presidential Transition of 2008‐2009. https://doi.org/10.1111/psq.12156
- <span class="ref" id="ref-doi-9b559402e4873f54" data-ids="doi:9b559402e4873f54"></span>Ribeiro, R. y Río, R. (2025). Desmonte e reconstrução das capacidades estatais: Dilemas da trajetória brasileira pós-pandemia. https://doi.org/10.24824/978652517832.5
- <span class="ref" id="ref-src-d42d680293286b2e" data-ids="src:d42d680293286b2e"></span>Rodrigues, M. A. M. (2011). Institutional conversion in the reform of public security in Brazil. https://openalex.org/W7120796056
- <span class="ref" id="ref-doi-28f17abb059bf1c1" data-ids="doi:28f17abb059bf1c1"></span>Ros, E. M., García‐Quevedo, J., Tchórzewska, K. B. y RÍO, P. D. (2024). Carrot first, stick second? Environmental policy-mix sequencing and green technologies. https://doi.org/10.1016/j.techfore.2024.123835
- <span class="ref" id="ref-doi-6e9d1d59757c8e40" data-ids="doi:6e9d1d59757c8e40"></span>Rossetti, A. y Garzón Mogollón, O. D. (2002). La reforma de salud y su componente político: un análisis de factibilidad. https://doi.org/10.1016/s0213-9111(02)71631-2
- <span class="ref" id="ref-doi-68152ce60094b1f9" data-ids="doi:68152ce60094b1f9"></span>Ruano Ibarra, E. D. S. (2017). Red regional de emprendimiento del Cauca: Avances y desafíos de un instrumento de política pública. https://doi.org/10.18566/rces.v24n35.a11
- <span class="ref" id="ref-doi-4b6ec2d1ae480c5d" data-ids="doi:4b6ec2d1ae480c5d"></span>Russo, A. C., Vaz, J. C., Pavão, R. M. y Racorti, V. S. (2022). Identificação das capacidades estatais demandadas para viabilizar a gestão e possibilitar a análise de dados do Grupo de Ações Táticas Especiais (GATE) da Polícia Militar do Estado de São Paulo. https://doi.org/10.36776/ribsp.v5i13.157
- <span class="ref" id="ref-src-8fd5d9b761d0d433" data-ids="src:8fd5d9b761d0d433"></span>Rúčka, M. (2026). The transition of reform agendas after a change of government: a case study of the regulatory impact assessment reform. https://openalex.org/W7221580736
- <span class="ref" id="ref-doi-21063cc7f734c42b" data-ids="doi:21063cc7f734c42b"></span>Santamarı́a, L. y Rodríguez-Gironés, M. A. (2006). A new algorithm to calculate the nestedness temperature of presence–absence matrices. https://doi.org/10.1111/j.1365-2699.2006.01444.x
- <span class="ref" id="ref-doi-f424155d2b2fa13a" data-ids="doi:f424155d2b2fa13a"></span>Santos, A. M. B. P., Borges, A. W. y Júnior, V. M. V. (2023). A LEI DE ACESSO À INFORMAÇÃO: UMA ANÁLISE CRÍTICA, À LUZ DA DOUTRINA. https://doi.org/10.25110/rcjs.v26i1.2023-022
- <span class="ref" id="ref-doi-68e08dac09a51408" data-ids="doi:68e08dac09a51408"></span>Schneider, V. (2006). Redes de políticas públicas e a condução de sociedades complexas. https://doi.org/10.15448/1984-7289.2005.1.33
- <span class="ref" id="ref-doi-ce26aedf1fc75142" data-ids="doi:ce26aedf1fc75142"></span>Shan, H., Zhao, K. y Gao, Y. (2025). Policy-mix and SME innovation: Evidence from China. https://doi.org/10.1371/journal.pone.0319080
- <span class="ref" id="ref-doi-a4e03dd627dccb47" data-ids="doi:a4e03dd627dccb47"></span>Shen, C., Ji, C., Yue, S., Shen, X., Huang, X. y Song, Y. (2024). Empowering LLMs for Long-Text Information Extraction in Chinese Legal Documents. https://doi.org/10.1007/978-981-97-9431-7_35
- <span class="ref" id="ref-doi-a1c0cba7848be922" data-ids="doi:a1c0cba7848be922"></span>Sibley, E., Brabeck, K., Lykes, B. y Kene, P. (2014). Ethical Ambiguities in Participatory Action Research With Unauthorized Migrants. https://doi.org/10.1080/10508422.2014.920707
- <span class="ref" id="ref-doi-fa6c8f6bc91c1ca0" data-ids="doi:fa6c8f6bc91c1ca0"></span>Soergel, B., Keppler, D., Kriegler, E., Iacobuţă, G., Dombrowsky, I. y Weindl, I. (2024). Policy mixes for sustainable development pathways: representation in integrated assessment models. https://doi.org/10.1088/1748-9326/ad993a
- <span class="ref" id="ref-doi-131c94b3405f2b0c" data-ids="doi:131c94b3405f2b0c"></span>Souza, C. H. L. (2016). Capacidades estatais para a promoção de processos participativos: uma análise da forma de organização de conferências nacionais. https://doi.org/10.26512/2016.02.d.20461
- <span class="ref" id="ref-doi-844d1ff0af845ba8" data-ids="doi:844d1ff0af845ba8"></span>Spanhol Finocchio, C. P., Vargas Mores, G., Dewes, H. y Freitas Dewes, M. (2018). Measuring scientific fundamentals of public policies related to health through text mining (Preprint). https://doi.org/10.2196/preprints.11719
- <span class="ref" id="ref-doi-c053af042c69e48e" data-ids="doi:c053af042c69e48e"></span>Spire, A. (2001). Rétention : une indignation oubliée. https://doi.org/10.3917/pld.050.0020
- <span class="ref" id="ref-doi-a05f0bf57c029bf6" data-ids="doi:a05f0bf57c029bf6"></span>Sin autor (2022). State Infrastructural Power and Social Transfers. https://doi.org/10.1093/oso/9780192862525.003.0003
- <span class="ref" id="ref-src-a8c4153b0f80308d" data-ids="src:a8c4153b0f80308d"></span>Sánchez Rippe, J. D. (2026). Operacionalizar el cambio institucional gradual: desarrollo y aplicación de un marco analítico a la política minero-energética colombiana (1974–2026). https://openalex.org/W7221406017
- <span class="ref" id="ref-doi-19da063bb8ba0961" data-ids="doi:19da063bb8ba0961"></span>Tagarelli, A., Vega, D., Perna, D., Magnani, M. y Interdonato, R. (2020). Multilayer network simplification: Approaches, models and methods. https://doi.org/10.1016/j.cosrev.2020.100246
- <span class="ref" id="ref-src-ffdb12626582f1eb" data-ids="src:ffdb12626582f1eb"></span>Talamini, E., Wubben, E. y Dewes, H. (2010). The macro-environment for liquid biofuels in the US mass media, science and government. https://openalex.org/W2098423226
- <span class="ref" id="ref-doi-a505cb856fcdfdf2" data-ids="doi:a505cb856fcdfdf2"></span>Talamini, E. y Dewes, H. (2012). The macro-environment for liquid Biofuels in Brazilian science and public policies. https://doi.org/10.1093/scipol/scr002
- <span class="ref" id="ref-doi-dbb64ddf724edf63" data-ids="doi:dbb64ddf724edf63"></span>Tana, M. T. (2021). Continuity or Change?: Prospects for Japan’s Mindanao Peacebuilding Strategy. https://doi.org/10.1163/2667078x-bja10007
- <span class="ref" id="ref-doi-4f1753d1a305489d" data-ids="doi:4f1753d1a305489d"></span>Tang, P. M. (2018). “Project Battle” or “Policy War”?: Protest, Advocacy, and the Outcomes of Environmental Contention in China. https://doi.org/10.1177/186810261804700101
- <span class="ref" id="ref-doi-d7f36bbf7fff8c2e" data-ids="doi:d7f36bbf7fff8c2e"></span>Taylor, A. y Atkins, F. (2025). The Relevance of Urban Water Metabolism to Groundwater Governance: Insights from Two South African Cities. https://doi.org/10.3390/urbansci9120515
- <span class="ref" id="ref-doi-efd0d12bfb124e4c" data-ids="doi:efd0d12bfb124e4c"></span>Thomas, E. A. y Langhout, R. D. (2010). Imagining Participatory Action Research in Collaboration with Children: an Introduction. https://doi.org/10.1007/s10464-010-9321-1
- <span class="ref" id="ref-doi-a26df68b3bbda00d" data-ids="doi:a26df68b3bbda00d"></span>Tisdall, K., Kay, E. y Hill, M. (2010). Policy Change under Devolution: The Prism of Children's Policy. https://doi.org/10.1017/s1474746410000369
- <span class="ref" id="ref-doi-4db8b3c0dd14b2df" data-ids="doi:4db8b3c0dd14b2df"></span>Trujillo Osorio, C., Revelo-Osorio, L. y Peña, M. (2023). Aportes al estudio de las redes hidrosociales desde los métodos de análisis de redes sociales ARS. https://doi.org/10.21680/1982-1662.2023v6n36id31545
- <span class="ref" id="ref-doi-a33840ffc97014b5" data-ids="doi:a33840ffc97014b5"></span>Vallina, B., Branchini, B. y Henar Lomeña, L. (2026). Uso y aplicación de la inteligencia artificial en políticas públicas de empleo e inclusión social: una revisión exploratoria. https://doi.org/10.5569/1134-7147.87.02
- <span class="ref" id="ref-doi-6901134c49b11d23" data-ids="doi:6901134c49b11d23"></span>Varone, F., Ingold, K. M. y Fischer, M. (2018). Policy Networks and the Roles of Public Administrations. https://doi.org/10.1007/978-3-319-92381-9_20
- <span class="ref" id="ref-src-d9e2daa8a3803dbd" data-ids="src:d9e2daa8a3803dbd"></span>Velásquez Ospina, M. (2010). Despotic and infrastructural power in Colombia. https://openalex.org/W1948251974
- <span class="ref" id="ref-doi-ed43eea8ff51e70e" data-ids="doi:ed43eea8ff51e70e"></span>Vieira, D. M. y Goulart, L. N. (2020). Construção de um modelo de análise de redes de políticas públicas em contextos de federalismo e de presidencialismo de coalizão. https://doi.org/10.1590/1679-395177075
- <span class="ref" id="ref-doi-42b32a27e09c1edc" data-ids="doi:42b32a27e09c1edc"></span>Villadsen, A. R., Hu, L., Huang, T. y Guan, X. (2026). Bridging Hierarchy and Network: Network Multiplexity in Multi-Level Policy Implementation in China. https://doi.org/10.1080/01900692.2026.2641192
- <span class="ref" id="ref-doi-fb79628f9c7019be" data-ids="doi:fb79628f9c7019be"></span>Wagner, D., Kenis, P. y Brandes, U. (1999). Centrality in Policy Network Drawings. https://doi.org/10.1007/3-540-46648-7_26
- <span class="ref" id="ref-doi-44a2c681966ee7a8" data-ids="doi:44a2c681966ee7a8"></span>Wang et al. (2024). Self-similarity of multilayer networks. https://doi.org/10.1088/1674-1056/ad8a47
- <span class="ref" id="ref-doi-d2c25838cbf2d635" data-ids="doi:d2c25838cbf2d635"></span>Wang, C., Duan, T. y Zhao, X. (2026). The Policy Shift from Energy to Carbon Dual-Control Targets in Building Energy Efficiency: A Textual Analysis of Tianjin’s Policies over Three Decades Through the Lens of Policy Instruments. https://doi.org/10.3390/buildings16091831
- <span class="ref" id="ref-doi-392df0c34ad7d8f5" data-ids="doi:392df0c34ad7d8f5"></span>Wang, S. y Mai, S. (2024). Study on the Theme Evolution and Synergy Assessment of China’s New Energy Vehicle Policy Texts. https://doi.org/10.3390/su16177260
- <span class="ref" id="ref-doi-5b51ec664f447607" data-ids="doi:5b51ec664f447607"></span>Weare, C., Esparza, N. y Lichterman, P. (2014). Collaboration and Culture: Organizational Culture and the Dynamics of Collaborative Policy Networks. https://doi.org/10.1111/psj.12077
- <span class="ref" id="ref-doi-2accb69fc05bf4bc" data-ids="doi:2accb69fc05bf4bc"></span>Witte, B., Heemskerk, E., Takes, F. y Kosters, W. (2018). Multiplex network motifs as building blocks of corporate networks. https://doi.org/10.1007/s41109-018-0094-z
- <span class="ref" id="ref-doi-7922ce4fbdec6d96" data-ids="doi:7922ce4fbdec6d96"></span>Wu, J., Wen, P., Fu, Y. y Shu, Y. (2025). Exploring knowledge structure of “dual carbon” policies: Combining computational text mining and knowledge graph. https://doi.org/10.1016/j.esr.2025.101976
- <span class="ref" id="ref-doi-d9b38f9ab8f54d57" data-ids="doi:d9b38f9ab8f54d57"></span>Zepa, I. y Hoffmann, V. (2023). Policy mixes across vertical levels of governance in the EU: The case of the sustainable energy transition in Latvia. https://doi.org/10.1016/j.eist.2023.100699
- <span class="ref" id="ref-doi-77ee5283556d3d9c" data-ids="doi:77ee5283556d3d9c"></span>Zhou, D., Guo, J. y Zhang, P. (2023). Policy complementary or policy crowding-out? Effects of cross-instrumental policy mix on green innovation in China. https://doi.org/10.1016/j.techfore.2023.122530
- <span class="ref" id="ref-doi-646a3e00baba67eb" data-ids="doi:646a3e00baba67eb"></span>Zicha, B., Joly, J. y Dandoy, R. (2014). Does the government agreement’s grip on policy fade over time? An analysis of policy drift in Belgium. https://doi.org/10.1057/ap.2014.18
- <span class="ref" id="ref-doi-0ad245255378a178" data-ids="doi:0ad245255378a178"></span>Zimmermann, A. B., Oberlack, C., Schneider, F., Providoli, I., Schmid, L. G. y Giger, M. (2019). Transdisciplinary co-production of knowledge and sustainability transformations: Three generic mechanisms of impact generation. https://doi.org/10.1016/j.envsci.2019.08.017
