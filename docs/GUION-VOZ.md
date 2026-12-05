# Guion para grabar tu voz

Generado automáticamente desde los textos de la app (`npm run voice-script`). Si cambias un texto, vuelve a generarlo.

## Cómo grabar
1. Lugar silencioso, sin eco (un armario con ropa o una manta sobre la cabeza ayudan). Misma distancia al micrófono en toda la sesión; el del móvil sirve si lo apoyas.
2. Lee **exactamente** el texto de cada fila, con voz calmada y sin prisa. Deja un segundo de silencio antes y después.
3. Guarda cada frase como **MP3 con el nombre exacto de la columna «Archivo»** (por ejemplo `nube_01.mp3`). Mono y 22 050 Hz o más; si no sabes de formatos, cualquier MP3 vale.
4. Copia los archivos en `public/audio/<idioma>/` sustituyendo los actuales (los nombres son los mismos). Las carpetas `breath/` van dentro de `breath/`.
5. Si falta alguno, la app usa el que ya existe: puedes ir sustituyendo poco a poco, por grupos.
6. Cuida el volumen parecido entre frases (la app no lo iguala). Recomendado: normalizar todo a la vez con Audacity (Efecto → Normalizar a −3 dB) o con `ffmpeg -i in.mp3 -af loudnorm out.mp3`.

Orden recomendado: primero las gratuitas (edición de prueba), después el pack completo.

---

# Español — 251 frases

## Respiraciones (se usan en todas las respiraciones del lunes) · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `es/breath/in.mp3` | Inhala | ✅ Ya grabado con tu voz |
| `es/breath/out.mp3` | Exhala | ✅ Ya grabado con tu voz |
| `es/breath/hold.mp3` | Pausa | ✅ Ya grabado con tu voz |
| `es/breath/n2.mp3` | dos | El número 2. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n3.mp3` | tres | El número 3. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n4.mp3` | cuatro | El número 4. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n5.mp3` | cinco | El número 5. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n6.mp3` | seis | El número 6. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n7.mp3` | siete | El número 7. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n8.mp3` | ocho | El número 8. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n9.mp3` | nueve | El número 9. Cuenta los segundos en voz baja y pausada. |
| `es/breath/n10.mp3` | diez | El número 10. Cuenta los segundos en voz baja y pausada. |
| `es/breath/m0_0.mp3` | La paz | Mantra «La paz empieza conmigo»: una sílaba o palabra por dedo, a ritmo constante. |
| `es/breath/m0_1.mp3` | empieza |  |
| `es/breath/m0_2.mp3` | con |  |
| `es/breath/m0_3.mp3` | migo |  |
| `es/breath/m1_0.mp3` | Doy | Mantra «Doy gracias hoy»: una sílaba o palabra por dedo, a ritmo constante. |
| `es/breath/m1_1.mp3` | gra |  |
| `es/breath/m1_2.mp3` | cias |  |
| `es/breath/m1_3.mp3` | hoy |  |

## La nube · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `es/nube_01.mp3` | Si podemos, nos tumbamos y movemos un poco los pies, las piernas, los brazos, las manos y un poco la cabeza. |  |
| `es/nube_02.mp3` | Ahora cierra los ojos, respira hondo, e imagina que estás tumbado sobre un césped verde y muy blandito. |  |
| `es/nube_03.mp3` | Miras hacia arriba y ves un cielo muy azul, totalmente despejado y brillante. |  |
| `es/nube_04.mp3` | De repente, una nube baja y viene hacia ti. Parece que te dice: súbete. |  |
| `es/nube_05.mp3` | Dices: de acuerdo. Te subes en la nube y te tumbas. Uy, qué blandita. |  |
| `es/nube_06.mp3` | La nube te lleva hacia arriba, hacia arriba, muy alto. Ahora estás flotando con la nube. Respira. |  |
| `es/nube_07.mp3` | Te lleva a ese sitio que te gusta tanto, el sitio que más te gusta, con los colores y los sonidos que más te gustan. Respira. |  |
| `es/nube_08.mp3` | Ya has llegado a tu sitio favorito. La nube va bajando poco a poco, y aterriza. Qué bonito es este sitio. |  |
| `es/nube_09.mp3` | Cuando la nube se va, te despides de ella. Y se lleva todas tus preocupaciones, y las cosas que a ti no te gustan, y todo lo que te molesta. |  |
| `es/nube_10.mp3` | Entonces te sientes muy feliz, contento o contenta, por dentro y por fuera. Y además estás en calma. Respira. Sigue respirando. |  |
| `es/nube_11.mp3` | Y ahora puedes moverte, poquito a poco. Inhala profundo. Exhala. Muévete un poquito. |  |
| `es/nube_12.mp3` | Y cuando estés preparado, puedes abrir los ojos, sentarte, y escuchar algún sonido a tu alrededor. Adiós, nube. |  |

## De semilla a árbol · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `es/semilla_01.mp3` | Empezamos en la postura del niño, como una semilla en la tierra. Riega la semilla. | Postura: Postura del niño |
| `es/semilla_02.mp3` | Despacio, la semilla empieza a crecer. Muñeca de trapo: deja caer el cuerpo hacia delante, suelto y blandito. | Postura: Muñeca de trapo |
| `es/semilla_03.mp3` | Salen los primeros brotes. Sube despacio, como un brote que sale de la tierra. | Postura: Primeros brotes |
| `es/semilla_04.mp3` | Postura del árbol. Primero hacia un lado, y luego hacia el otro. | Postura: Árbol, a los dos lados |
| `es/semilla_05.mp3` | El árbol crece del todo. Sube los brazos hacia arriba. | Postura: Árbol con los brazos arriba |
| `es/semilla_06.mp3` | Sopla el viento y mueve las hojas y las ramas, hacia un lado y hacia el otro. | Postura: Sopla el viento |
| `es/semilla_07.mp3` | Algunas hojas caen despacito al suelo. | Postura: Caen las hojas |
| `es/semilla_08.mp3` | Vuelve a la postura del niño, o túmbate en el suelo a descansar. Respira. | Postura: Descanso |

## Yogui dice · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `es/yogui_prefix.mp3` | Yogui dice | Se dice antes de cada postura cuando «Yogui dice». |
| `es/yogui_mountain.mp3` | Postura de la montaña |  |
| `es/yogui_star.mp3` | Postura de la estrella |  |
| `es/yogui_tree.mp3` | Postura del árbol |  |
| `es/yogui_child.mp3` | Postura del niño |  |
| `es/yogui_cat.mp3` | Postura del gato |  |
| `es/yogui_cow.mp3` | Postura de la vaca |  |
| `es/yogui_dog.mp3` | Perro boca abajo |  |
| `es/yogui_ragdoll.mp3` | Muñeca de trapo |  |
| `es/yogui_warrior.mp3` | Guerrero dos |  |
| `es/yogui_dancer.mp3` | Postura del bailarín |  |
| `es/yogui_boat.mp3` | Postura del barco |  |
| `es/yogui_bridge.mp3` | Postura del puente |  |
| `es/yogui_cierre_01.mp3` | Una última ronda, sin trampas. Aquí no hay «Yogui dice»: solo escucha y siente. | Última ronda tranquila (fuera del juego). Voz más suave y despacio. |
| `es/yogui_cierre_02.mp3` | Abre los brazos como una estrella. |  |
| `es/yogui_cierre_03.mp3` | Ahora, crece despacito como un árbol. |  |
| `es/yogui_cierre_04.mp3` | Y para terminar, lleva una mano a tu bolsillo, o imagina que lo tienes. Imagina que ahí tienes una piedrita amiga, la del miércoles o una que imagines. Puedes llevártela contigo y acordarte de esta pausa cuando quieras. |  |

## Tensa y Relaja · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/tensa_01.mp3` | Túmbate si puedes, cierra los ojos y haz los últimos movimientos que tu cuerpo necesite. Vamos a apretar y a soltar algunas partes del cuerpo. |  |
| `es/tensa_02.mp3` | Empieza por los pies y los dedos de los pies: apriétalos todo lo que puedas… y ahora suéltalos. Siente lo relajados que están ahora tus pies. Repite para ti mismo o para ti misma: «Mis pies están relajados». |  |
| `es/tensa_03.mp3` | Aprieta las piernas todo lo que puedas… y ahora suéltalas. Siente lo pesadas que están tus piernas sobre el suelo. Repite: «Mis piernas están relajadas». |  |
| `es/tensa_04.mp3` | Aprieta la barriga todo lo que puedas… y ahora suéltala. Siente lo blandita y relajada que está tu barriga. Repite: «Mi barriga está relajada». |  |
| `es/tensa_05.mp3` | Aprieta las manos en un puño y aprieta los brazos muy fuerte… y ahora suelta las manos y los brazos. Siente lo relajados que están ahora. Repite: «Mis brazos y mis manos están relajados». |  |
| `es/tensa_06.mp3` | Aprieta la cara, los ojos y la boca todo lo que puedas… y ahora suelta y relaja todos los músculos de la cara. Siente lo relajada que está tu cara. Repite: «Mi cara está relajada». |  |
| `es/tensa_07.mp3` | Haz una pausa y repasa todas las partes del cuerpo, que ahora están relajadas. «Mis pies y mis piernas están relajados, mi barriga está relajada, mis brazos y mis manos están relajados, mi cara está relajada. Estoy relajado, estoy relajada.» |  |
| `es/tensa_08.mp3` | Ahora respira hondo y despacio. Lleva las rodillas al pecho y rueda un poquito de un lado a otro. Rueda hacia un lado, abre los ojos con suavidad y siéntate despacio. ¡Respira! |  |

## El Tesoro · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/tesoro_01.mp3` | Había una pequeña rana que estaba buscando un Tesoro. |  |
| `es/tesoro_02.mp3` | El Tesoro estaba escondido en algún lugar del bosque. |  |
| `es/tesoro_03.mp3` | Cuando se encontró con la jirafa, le preguntó dónde estaba el Tesoro, pero la jirafa no sabía dónde estaba. |  |
| `es/tesoro_04.mp3` | Luego le preguntó al león, pero él tampoco sabía. |  |
| `es/tesoro_05.mp3` | Finalmente se encontró con una rana, y ella le dijo que debía ir al río: «Allí encontrarás el tesoro más hermoso». |  |
| `es/tesoro_06.mp3` | La rana fue a la orilla del río y miró el agua… ¿y adivina lo que vio? |  |
| `es/tesoro_07.mp3` | Vio el reflejo de ella misma en el agua. Ese era el Tesoro, el más hermoso Tesoro. |  |
| `es/tesoro_08.mp3` | Recuerda que eres el tesoro más hermoso que uno puede encontrar. |  |

## La estrella de mar · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/estrella_01.mp3` | Empezamos tumbados en el suelo. Asegúrate de que hay espacio para abrir los brazos y las piernas. |  |
| `es/estrella_02.mp3` | ¿Sabías que las estrellas de mar respiran por el centro de su cuerpo? Ella come por su centro y se mueve desde su centro. |  |
| `es/estrella_03.mp3` | Vamos a imaginar que ahora somos estrellas de mar. |  |
| `es/estrella_04.mp3` | Primero, pon las manos sobre tu barriga. Inhala: siente cómo tus manos suben. Exhala: siente cómo tus manos bajan. |  |
| `es/estrella_05.mp3` | Ahora estira los brazos y las piernas, como si acabaras de despertar. |  |
| `es/estrella_06.mp3` | Inhala y estira, como si tus brazos, tu cuello y tus piernas fueran los brazos de la estrella. Exhala y relaja brazos y piernas. Repite al menos cinco respiraciones. |  |

## El globo rojo · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/globo_01.mp3` | Busca una postura cómoda. Haz los últimos movimientos que necesites: sacude las piernas, los brazos, mueve los hombros. |  |
| `es/globo_02.mp3` | Ahora respira hondo y exhala. Cierra los ojos y respira. |  |
| `es/globo_03.mp3` | Imagina que miras al cielo y ves un globo que viene hacia ti. Es un globo rojo. |  |
| `es/globo_04.mp3` | Tiene una cuerda que llega hasta ti. Agárrala. Al agarrarla, sientes que tus pies se separan del suelo. |  |
| `es/globo_05.mp3` | El globo te lleva hacia arriba, muy alto en el cielo. Ahora estás volando y ves un paisaje precioso desde allí. |  |
| `es/globo_06.mp3` | Llegas a tu lugar favorito, ese que solo tú sabes cómo es. |  |
| `es/globo_07.mp3` | El globo te baja hasta allí. ¿Qué puedes ver? ¿Qué sonidos puedes escuchar? ¿Puedes oler algo? |  |
| `es/globo_08.mp3` | Respira y disfruta. Estás tan feliz de estar en tu lugar favorito. Respira. |  |
| `es/globo_09.mp3` | Ahora estás listo para irte. Te llevas tu felicidad contigo. Aquí está otra vez el globo rojo: agarra la cuerda. |  |
| `es/globo_10.mp3` | El globo te trae de vuelta. Respira. |  |
| `es/globo_11.mp3` | Ya has llegado. Te despides del globo rojo. Estás muy feliz y agradecido por este viaje increíble. Respira hondo, dentro y fuera. |  |
| `es/globo_12.mp3` | Ahora puedes empezar a moverte despacio. Rueda hacia un lado, abre los ojos poco a poco y siéntate. |  |

## Ciclo de vida de la mariposa · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/ciclo_01.mp3` | Antes, explica el ciclo de vida de la mariposa. Ahora vamos a jugar al ciclo de la mariposa con posturas de yoga. |  |
| `es/ciclo_02.mp3` | Huevo: postura del niño. |  |
| `es/ciclo_03.mp3` | Oruga: rodillas, pecho y barbilla en el suelo, y las caderas altas. Intenta avanzar arrastrándote como una oruga. |  |
| `es/ciclo_04.mp3` | Capullo: tumbados de lado, en forma de plátano, con los brazos estirados por encima de la cabeza. |  |
| `es/ciclo_05.mp3` | Mariposa: sentados con las piernas en postura de mariposa, y los brazos subiendo y bajando, con la respiración de la mariposa. |  |
| `es/ciclo_06.mp3` | Huevo cósmico: rodillas al pecho y pies sin tocar el suelo, en equilibrio sobre los isquiones. |  |
| `es/ciclo_07.mp3` | Oruga: avanza arrastrándote por el suelo, o sube y baja en la postura de la cobra. |  |
| `es/ciclo_08.mp3` | Capullo: piernas arriba, apoyadas en la pared, o preparación de la vela. |  |
| `es/ciclo_09.mp3` | Mariposa: postura del zapatero con los pies despegados del suelo, las plantas juntas, en equilibrio sobre los isquiones. Los de tres a cuatro años pueden tumbarse boca arriba con las plantas de los pies juntas. |  |

## Mi nombre · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/nombre_01.mp3` | Primero, piensa en un gesto que represente tu nombre. |  |
| `es/nombre_02.mp3` | Sentados en círculo, muestra tu gesto al resto del grupo. |  |
| `es/nombre_03.mp3` | Ahora presta atención: ¿te acuerdas de los gestos de los demás? |  |
| `es/nombre_04.mp3` | Hacemos lo mismo con posturas de yoga: piensa entre una y tres posturas que representen tu nombre y muéstralas al grupo. |  |
| `es/nombre_05.mp3` | Un pequeño reto: ¿te acuerdas de las posturas de yoga de los demás, para cada nombre? |  |

## Drum drum · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/drum_01.mp3` | Tamborilea las partes de tu cuerpo. |  |
| `es/drum_02.mp3` | Empieza, por ejemplo, tamborileando dos veces en los muslos y luego una palmada. |  |
| `es/drum_03.mp3` | Sigue con el resto de las partes del cuerpo y crea una especie de ritmo de percusión. |  |
| `es/drum_04.mp3` | También puedes añadir a algunos alumnos tocando pequeños instrumentos de percusión, como huevos sonoros o palos de lluvia. |  |

## Lluvia · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/lluvia_01.mp3` | Vamos a hacer una tormenta de lluvia de mentira, haciendo ruidos con el cuerpo, sin decir nada. |  |
| `es/lluvia_02.mp3` | Chasquea los dedos o haz clic con la lengua: son las gotas de lluvia. |  |
| `es/lluvia_03.mp3` | Ahora llueve más deprisa: golpea con las manos sobre los muslos. |  |
| `es/lluvia_04.mp3` | Sopla el viento: frota las manos una contra otra. |  |
| `es/lluvia_05.mp3` | Hay truenos: pisa el suelo con cada pie, una vez. |  |
| `es/lluvia_06.mp3` | Y relámpagos: da una palmada con las manos por encima de la cabeza. |  |
| `es/lluvia_07.mp3` | Alterna viento, lluvia, truenos y relámpagos, para crear una tormenta. |  |
| `es/lluvia_08.mp3` | Ahora la tormenta se acaba. Ve más despacio y termina con unas pocas gotas de lluvia. |  |
| `es/lluvia_09.mp3` | Que el amor llueva sobre nosotros, que el amor nos rodee, que el amor crezca a través de nosotros. |  |
| `es/lluvia_10.mp3` | Que la paz llueva sobre nosotros, que la paz nos rodee, que la paz crezca a través de nosotros. |  |
| `es/lluvia_11.mp3` | Que el chocolate llueva sobre nosotros, que el chocolate nos rodee, que el chocolate crezca a través de nosotros. Puedes cambiar la última frase y disfrutar de las risas. |  |

## Saludo a la Luna · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/saludoluna_01.mp3` | Saludo a la Luna: para calmarnos y asentar la mente. Haz cada postura con calma y respira despacio. |  |
| `es/saludoluna_02.mp3` | Postura de la montaña: de pie, con los pies juntos y los brazos a los lados. Fuerte y tranquilo. |  |
| `es/saludoluna_03.mp3` | Inclinación lateral de pie: estira los brazos hacia arriba e inclínate hacia un lado y después hacia el otro. |  |
| `es/saludoluna_04.mp3` | Postura de la diosa: piernas bien abiertas y rodillas dobladas. |  |
| `es/saludoluna_05.mp3` | Postura de la estrella: los pies separados y los brazos abiertos. |  |
| `es/saludoluna_06.mp3` | Postura del triángulo: con las piernas abiertas, baja una mano hacia la pierna y sube la otra hacia el cielo. |  |
| `es/saludoluna_07.mp3` | Ángulo lateral: dobla la rodilla de delante y estira un brazo por encima de la cabeza. |  |
| `es/saludoluna_08.mp3` | Postura del corredor: un pie adelante y otro atrás, en zancada. |  |
| `es/saludoluna_09.mp3` | Sentadilla de malasana: baja en cuclillas, con las manos juntas delante del pecho. |  |
| `es/saludoluna_10.mp3` | Postura del corredor, con la otra pierna delante. |  |
| `es/saludoluna_11.mp3` | Ángulo lateral, hacia el otro lado. |  |
| `es/saludoluna_12.mp3` | Postura del triángulo, hacia el otro lado. |  |
| `es/saludoluna_13.mp3` | Postura de la estrella otra vez. |  |
| `es/saludoluna_14.mp3` | Postura de la diosa otra vez. |  |
| `es/saludoluna_15.mp3` | Inclinación lateral de pie, a un lado y al otro. |  |
| `es/saludoluna_16.mp3` | Y volvemos a la postura de la montaña. Repite la secuencia al menos tres veces, atento al ritmo de tu respiración: inhala, exhala. |  |

## El sabor de la Luna · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/sabor_01.mp3` | Esta actividad se basa en el cuento «¿A qué sabe la Luna?». Puedes empezar leyéndolo. Comenzamos haciendo el saludo a la Luna. |  |
| `es/sabor_02.mp3` | Primer personaje: la tortuga, en la postura del bebé. Como no llegaba a la Luna, pidió ayuda al elefante. |  |
| `es/sabor_03.mp3` | El elefante: hacemos grupos de cuatro, dos parejas frente a frente. Por parejas, cogeos por los hombros y dad la mano a la pareja de enfrente. Doblad el tronco, con las cabezas en el centro. |  |
| `es/sabor_04.mp3` | Como no alcanzaban la Luna, llamaron a la jirafa. Ponte de puntillas, con los brazos bien estirados, e intenta coger la Luna. |  |
| `es/sabor_05.mp3` | Como seguían sin alcanzarla, llamaron a la cebra y al zorro. Imita a una cebra comiendo hierba y a un zorro mirando a la Luna, en la postura del gato. |  |
| `es/sabor_06.mp3` | Y como seguían sin llegar, llamaron al león, que se puso entre la cebra y el zorro. Ruge si quieres. |  |
| `es/sabor_07.mp3` | Cada vez estaban más cerca, pero la Luna se alejaba un poquito. Llamaron al mono y al ratón. De pie con los pies juntos, haz de mono, y baja a la postura de malasana con las manos como si el ratón comiera su trocito de Luna. |  |
| `es/sabor_08.mp3` | Relajación. Tumbados en el suelo, imagina a qué te sabe la Luna: tú eres el ratoncito que por fin la alcanzó. Imagina cómo mezclas los ingredientes, cómo lo coges con el tenedor y cómo saboreas tu plato favorito. ¿A qué te sabe la Luna? |  |
| `es/sabor_09.mp3` | Para terminar, conversamos un poco sobre la importancia de trabajar juntos y de pedir ayuda cuando la necesitamos. |  |

## Escucha atenta · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/escucha_01.mp3` | Escucha atenta. Siéntate cómodo y cierra los ojos. Vamos a escuchar con mucha atención. |  |
| `es/escucha_02.mp3` | Fíjate en algo que puedas oír dentro de la clase. |  |
| `es/escucha_03.mp3` | Ahora, fíjate en algo que puedas oír fuera de la clase. |  |
| `es/escucha_04.mp3` | Ahora, fíjate en algo que puedas oír en la calle. |  |
| `es/escucha_05.mp3` | Y por último, fíjate en algo que puedas oír dentro de ti. Quizá tu respiración o los latidos de tu corazón. |  |
| `es/escucha_06.mp3` | Abre los ojos despacio. Comenta con tus compañeros qué has oído en cada momento. |  |
| `es/escucha_07.mp3` | Si quieres, dibuja algunas de las cosas que has escuchado. |  |

## Tu palma de la mano · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/palma_01.mp3` | Tu palma de la mano. Necesitas papel, lápices de colores, rotuladores o ceras, y pegatinas; si son en 3D, mejor. |  |
| `es/palma_02.mp3` | Apoya tu mano abierta sobre el papel y dibuja su contorno con un lápiz. |  |
| `es/palma_03.mp3` | Recorta tu mano de papel. |  |
| `es/palma_04.mp3` | Decora cada dedo con colores o con pegatinas. |  |
| `es/palma_05.mp3` | Ahora puedes usar esta mano para la respiración con los dedos. |  |
| `es/palma_06.mp3` | Si quieres, cierra los ojos y recorre cada dedo con el otro dedo. Fíjate en los colores o en la textura de las pegatinas mientras respiras. |  |

## Mindfulness para los sentidos · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/sentidos_01.mp3` | Mindfulness para los sentidos. Vamos a usar nuestros sentidos para estar aquí y ahora. Respira despacio. |  |
| `es/sentidos_02.mp3` | Yo puedo ver. Mira a tu alrededor y fíjate en tres cosas que puedes ver. |  |
| `es/sentidos_03.mp3` | Yo puedo sentir y tocar. Toca algo que tengas cerca: tu ropa, la mesa, tus manos. ¿Es suave, áspero, frío o caliente? |  |
| `es/sentidos_04.mp3` | Yo puedo oír. Cierra los ojos y escucha los sonidos que hay a tu alrededor. |  |
| `es/sentidos_05.mp3` | Yo puedo oler. Respira por la nariz y fíjate en qué olores hay. |  |
| `es/sentidos_06.mp3` | Abre los ojos y comparte con tus compañeros lo que has notado con cada sentido. |  |

## Momentos felices · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/felices_01.mp3` | Momentos felices. Vamos a pensar en las cosas que nos hacen felices. |  |
| `es/felices_02.mp3` | Cierra los ojos y piensa en algo que te hace feliz. Respira despacio y sonríe. |  |
| `es/felices_03.mp3` | Ahora dibuja al menos tres cosas que te hacen feliz. |  |
| `es/felices_04.mp3` | Comparte tu dibujo con tus compañeros y cuéntales por qué esas cosas te hacen feliz. |  |

## Súper poderes · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/poderes_01.mp3` | Súper poderes. Vamos a descubrir seis superpoderes. Si puedes, ten a mano unos pompones amarillos o blancos. |  |
| `es/poderes_02.mp3` | El saltador de palomitas. Pon un pompón, que son las palomitas, entre tus manos de capullo. Lánzalo hacia arriba y atrápalo con tus manos de mariposa. Repite y repite: es una actividad de atención plena. |  |
| `es/poderes_03.mp3` | El equilibrista de la cuerda. Pon un pompón sobre la cabeza y camina por la cuerda sin que se caiga. Prueba también a caminar hacia atrás. |  |
| `es/poderes_04.mp3` | El payaso en equilibrio, en la postura del árbol. Puedes poner un pompón sobre la cabeza. |  |
| `es/poderes_05.mp3` | La foca que aplaude. Túmbate boca abajo y sube a la postura de la cobra, la foca. Separa las manos del suelo e intenta aplaudir. |  |
| `es/poderes_06.mp3` | El hombre que respira fuego. Respira hondo y sopla por la boca a través de un tubo, que puede ser un rollo de papel decorado o una pajita. ¡Haz bailar las llamas! |  |
| `es/poderes_07.mp3` | El elefante que respira. De pie, con los pies muy separados y los brazos colgando delante, con las manos juntas como la trompa de un elefante. Al inhalar hondo por la nariz, sube los brazos por encima de la cabeza. Luego bájalos despacio mientras sueltas el aire por la boca. |  |

## Pelota imaginaria · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/pelota_01.mp3` | Pelota imaginaria. Vamos a pasarnos una pelota que no existe. Formad un círculo. |  |
| `es/pelota_02.mp3` | Lánzala con una mano y atrápala con una mano. |  |
| `es/pelota_03.mp3` | Lánzala con las dos manos y atrápala con las dos manos. |  |
| `es/pelota_04.mp3` | Dale una patada y atrápala, o devuélvela con otra patada. |  |
| `es/pelota_05.mp3` | Lánzala con el codo y atrápala, o devuélvela con la rodilla. |  |
| `es/pelota_06.mp3` | Sigue probando con otras partes del cuerpo. |  |
| `es/pelota_07.mp3` | Prueba también con otros ritmos: rápido, y en cámara lenta. |  |

## Lista de la compra de yoga · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/compra_01.mp3` | Lista de la compra de yoga. Un juego de memoria en círculo. Empieza el primero: «Voy de compras y compro un plátano». |  |
| `es/compra_02.mp3` | El siguiente añade otro objeto y repite los anteriores: «Fui de compras y compré un plátano y un perrito». |  |
| `es/compra_03.mp3` | Cada niño añade un objeto a la lista y repite los de antes: un plátano, un perrito, un avión… |  |
| `es/compra_04.mp3` | Añade una postura de yoga para cada objeto. Cada vez que se repite la lista, todos hacen las posturas. |  |
| `es/compra_05.mp3` | Mira hasta cuándo podéis seguir con el juego: es una señal de resiliencia. |  |
| `es/compra_06.mp3` | Termina el juego cuando veas que casi nadie recuerda los objetos de la larga lista de la compra. |  |

## Juego de obstáculos · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/obstaculos_01.mp3` | Juego de obstáculos. Tres retos de equilibrio y respiración. |  |
| `es/obstaculos_02.mp3` | El payaso en equilibrio sobre el caballo. Ponte la nariz de payaso y mantén el equilibrio sobre un bloque, en la postura del pájaro o del avión, el guerrero tres. |  |
| `es/obstaculos_03.mp3` | La postura del cañón. De pie, con los pies firmes en el suelo, apóyate en una pierna. Agarra con la mano la pierna contraria por detrás e inclínate hacia delante desde la cadera. Estira hacia delante la mano libre si puedes. Intenta mantener el equilibrio. |  |
| `es/obstaculos_04.mp3` | La respiración del globo. Sentado cómodamente, pon las manos alrededor de la boca, como si fueras a inflar un globo. Inhala hondo por la nariz y, al soltar el aire despacio por la boca, separa las manos como si inflaras un globo gigante. |  |
| `es/obstaculos_05.mp3` | Mantén las manos donde están mientras vuelves a inhalar y sepáralas un poco más al soltar el aire. Hazlo tres veces. |  |
| `es/obstaculos_06.mp3` | Ahora ata tu globo y suéltalo hacia el cielo. |  |

## Yoga stop · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/stop_01.mp3` | Yoga stop. Es un juego de estatuas: nos movemos y, cuando oímos «stop», nos quedamos congelados en la postura de yoga que se ha dicho. |  |
| `es/stop_02.mp3` | Muévete por el aula como quieras: camina, baila o salta con suavidad. |  |
| `es/stop_03.mp3` | Quien dirige dice una postura de yoga. Por ejemplo: la montaña. |  |
| `es/stop_04.mp3` | Y dice: «¡Stop!». Todos se congelan en esa postura, quietos como estatuas. Respira y mantén la postura unos segundos. |  |
| `es/stop_05.mp3` | Vuelve a moverte. Ahora se dice otra postura: el árbol. |  |
| `es/stop_06.mp3` | Y otra vez: «¡Stop!». Congelados en el árbol. Después probad con la estrella y el guerrero. |  |
| `es/stop_07.mp3` | Después de varias rondas, que sean los niños quienes digan la postura y den la señal de stop. |  |

## Mi casa del árbol · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/casa_01.mp3` | Imagina el árbol más bello del mundo, el que a ti te gusta más. Puede ser una palmera o un roble. |  |
| `es/casa_02.mp3` | ¿Es un árbol alto o bajito? ¿Con muchas ramas o con pocas ramas? |  |
| `es/casa_03.mp3` | Imagina que construyes una casa en ese árbol, en la parte más alta. Utiliza todas las herramientas que necesites para construir tu propio lugar. |  |
| `es/casa_04.mp3` | Ya lo tienes. Ahora sube hasta tu casa del árbol. Puedes traer contigo cualquier cosa que sea especial para ti: una mantita, un peluche, tu juguete favorito o una piedra. |  |
| `es/casa_05.mp3` | Imagina todo lo que puedes ver desde lo alto de tu casa del árbol. ¿Qué ves? Quizá veas un océano inmenso, un bosque lleno de árboles o toda una ciudad. Estás tan alto que casi puedes tocar el cielo. |  |
| `es/casa_06.mp3` | ¿Puedes oler algo? Quizás el mar, quizás los árboles, o tal vez la lluvia que acaba de caer. |  |
| `es/casa_07.mp3` | Imagina que estás tumbado en este espacio que has construido tú mismo. Está lleno de cojines muy blanditos y cómodos. Túmbate. |  |
| `es/casa_08.mp3` | ¿Puedes escuchar quizá el viento? ¿O las hojas de los árboles cuando se mueven con el viento? ¿O algún animal? |  |
| `es/casa_09.mp3` | Date cuenta de lo seguro que te sientes en tu casa del árbol. ¡Qué bien es sentirse así! Respira. Nada puede lastimarte aquí. |  |
| `es/casa_10.mp3` | Ahora puedes ir bajando de tu casa del árbol. Puedes volver a ella en cualquier momento: solo tienes que cerrar los ojos y ver ese lugar favorito para ti. |  |
| `es/casa_11.mp3` | Abre los ojos poco a poco y respira profundo. Presta atención: ¿puedes escuchar algún sonido a tu alrededor? Gracias. |  |

## Botella de la Calma · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/botella_01.mp3` | Mezcla todos los ingredientes en la botella de plástico. | ✅ Ya grabado con tu voz |
| `es/botella_02.mp3` | Asegúrate de que está bien cerrada. | ✅ Ya grabado con tu voz |
| `es/botella_03.mp3` | Agita la botella. | ✅ Ya grabado con tu voz |
| `es/botella_04.mp3` | Y observa. Observa la purpurina. | ✅ Ya grabado con tu voz |
| `es/botella_05.mp3` | Como tus pensamientos, a veces están agitados. | ✅ Ya grabado con tu voz |
| `es/botella_06.mp3` | Pero cuando respiras y pausas, tus pensamientos se asientan, se aquietan, se calman. | ✅ Ya grabado con tu voz |
| `es/botella_07.mp3` | De la misma manera, la purpurina baja hacia abajo, hacia la parte más baja de la botella. | ✅ Ya grabado con tu voz |
| `es/botella_08.mp3` | Respira. Y observa. | ✅ Ya grabado con tu voz |

## Saludo de la Mariposa · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/mariposa_01.mp3` | Mariposa arriba. Inhala y estira los brazos hacia arriba, como alas abiertas. |  |
| `es/mariposa_02.mp3` | Mariposa abajo. Exhala y baja los brazos abiertos hacia los lados. |  |
| `es/mariposa_03.mp3` | Muñeca de trapo. Dóblate hacia delante y deja colgar el cuerpo, blandito. |  |
| `es/mariposa_04.mp3` | Salto atrás. Da un paso o salta hacia atrás con los pies. |  |
| `es/mariposa_05.mp3` | Plancha. Cuerpo recto como una tabla, apoyado en manos y pies. |  |
| `es/mariposa_06.mp3` | Perro hacia arriba. Pecho al frente y mira hacia arriba, con los brazos estirados. |  |
| `es/mariposa_07.mp3` | Perro hacia abajo. Empuja las caderas hacia arriba y forma un triángulo. |  |
| `es/mariposa_08.mp3` | Salto adelante. Da un paso o salta hacia delante, hacia tus manos. |  |
| `es/mariposa_09.mp3` | Muñeca de trapo. Otra vez blandito, como una muñeca de trapo. |  |
| `es/mariposa_10.mp3` | Mariposa arriba. Sube despacio con los brazos abiertos, como alas. |  |
| `es/mariposa_11.mp3` | Namaste. Junta las manos delante del corazón y respira. Gracias. |  |

## El Barco · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/barco_01.mp3` | Cuatro barcos. Vamos a probar cuatro barcos distintos. En cada uno, mantén de tres a cinco respiraciones. |  |
| `es/barco_02.mp3` | Barco velero. Siéntate, sube las piernas y estira los brazos hacia delante, como las velas. |  |
| `es/barco_03.mp3` | Barco rápido. Inclínate un poco hacia atrás con las piernas bien estiradas, como una lancha que corre. |  |
| `es/barco_04.mp3` | Barco pequeño. Dobla las rodillas y sujétalas con las manos, bien pequeñito. |  |
| `es/barco_05.mp3` | Barco catamarán. Dos cascos, un barco: separa las piernas en V y estira los brazos a los lados. |  |
| `es/barco_06.mp3` | Descanso. Abraza tus rodillas y respira. Has navegado muy bien. |  |

## Sopla el viento · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/viento_01.mp3` | Ponte en postura del árbol, con las manos arriba como ramas. |  |
| `es/viento_02.mp3` | Sopla el viento y mueve las hojas y las ramas hacia un lado… y hacia el otro. ¿Qué tipo de árbol eres? ¿Tienes frutos? |  |
| `es/viento_03.mp3` | En parejas: uno hace cosquillas suaves con una pluma. ¿Cuánto aguantas en árbol? |  |
| `es/viento_04.mp3` | Cambiad de turno. Ahora hace cosquillas el otro. |  |
| `es/viento_05.mp3` | Formamos un bosque en círculo. Apoyado en un pie, respira cinco veces. |  |
| `es/viento_06.mp3` | Cambia de pie y respira otras cinco veces. |  |
| `es/viento_07.mp3` | Baja las manos despacio. Eres un árbol fuerte y tranquilo. |  |

## Semáforo yoga · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `es/semaforo_green.mp3` | Luz verde: ¡caminad! |  |
| `es/semaforo_yellow.mp3` | Luz amarilla: ¡corred! |  |
| `es/semaforo_red_0.mp3` | Luz roja: ¡congelados en postura del triángulo! |  |
| `es/semaforo_red_1.mp3` | Luz roja: ¡congelados en postura del árbol! |  |
| `es/semaforo_red_2.mp3` | Luz roja: ¡congelados en postura del águila! |  |
| `es/semaforo_red_3.mp3` | Luz roja: ¡congelados en postura de la silla! |  |
| `es/semaforo_red_4.mp3` | Luz roja: ¡congelados en postura del bailarín! |  |

---

# English — 251 frases

## Respiraciones (se usan en todas las respiraciones del lunes) · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `en/breath/in.mp3` | Breathe in | Una palabra, tranquila. Se dice cada vez que empieza la inspiración. |
| `en/breath/out.mp3` | Breathe out | Se dice cada vez que empieza la espiración. |
| `en/breath/hold.mp3` | Pause | Cuando se retiene el aire. |
| `en/breath/n2.mp3` | two | El número 2. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n3.mp3` | three | El número 3. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n4.mp3` | four | El número 4. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n5.mp3` | five | El número 5. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n6.mp3` | six | El número 6. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n7.mp3` | seven | El número 7. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n8.mp3` | eight | El número 8. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n9.mp3` | nine | El número 9. Cuenta los segundos en voz baja y pausada. |
| `en/breath/n10.mp3` | ten | El número 10. Cuenta los segundos en voz baja y pausada. |
| `en/breath/m0_0.mp3` | Peace | Mantra «Peace Begins With Me»: una sílaba o palabra por dedo, a ritmo constante. |
| `en/breath/m0_1.mp3` | Begins |  |
| `en/breath/m0_2.mp3` | With |  |
| `en/breath/m0_3.mp3` | Me |  |
| `en/breath/m1_0.mp3` | I | Mantra «I Am Thankful»: una sílaba o palabra por dedo, a ritmo constante. |
| `en/breath/m1_1.mp3` | Am |  |
| `en/breath/m1_2.mp3` | Thank |  |
| `en/breath/m1_3.mp3` | ful |  |

## La nube · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `en/nube_01.mp3` | If possible, lie down. Move your legs, feet, arms and hands a little. |  |
| `en/nube_02.mp3` | Now close your eyes, take a deep breath, and imagine that you are lying on soft, cozy, green and fresh grass. |  |
| `en/nube_03.mp3` | The sky is clear and blue. |  |
| `en/nube_04.mp3` | Suddenly a cloud comes up. It is coming to you. Look! It is inviting you to come up on the cloud. |  |
| `en/nube_05.mp3` | Ok, you decide to go up on the cloud and lie down. |  |
| `en/nube_06.mp3` | The cloud takes you up in the sky. You are now very high. Breathe. |  |
| `en/nube_07.mp3` | It is taking you to that place that you love so much. It has all the colours and smells that you like the most. |  |
| `en/nube_08.mp3` | The cloud is now slowly going down. Here you are, you have already arrived. Wow, this place is amazingly beautiful. |  |
| `en/nube_09.mp3` | The cloud is ready to leave now, and with it, it takes all your worries, things that you don't like. So you say goodbye to all of that. Breathe. |  |
| `en/nube_10.mp3` | Look around you, at your favourite place. You feel happy inside and outside. You also feel very peaceful and calm. Take a deep breath in and out. |  |
| `en/nube_11.mp3` | You can start moving a little bit. Slowly roll onto one side, breathe, and slowly sit down. |  |
| `en/nube_12.mp3` | Open your eyes. Goodbye, cloud. |  |

## De semilla a árbol · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `en/semilla_01.mp3` | We start in child pose, like a seed in the soil. Water the seed. | Postura: Child pose |
| `en/semilla_02.mp3` | Slowly, the seed starts to grow. Rag doll pose: let your body hang forward, loose and soft. | Postura: Rag doll |
| `en/semilla_03.mp3` | The first sprouts come out. Rise up slowly, like a sprout coming out of the ground. | Postura: First sprouts |
| `en/semilla_04.mp3` | Tree pose. First on one side, and then on the other. | Postura: Tree, both sides |
| `en/semilla_05.mp3` | The tree grows tall. Reach your arms up. | Postura: Tree with arms up |
| `en/semilla_06.mp3` | The wind blows and moves the leaves and the branches, to one side and to the other. | Postura: The wind blows |
| `en/semilla_07.mp3` | Some leaves fall slowly to the ground. | Postura: Leaves fall |
| `en/semilla_08.mp3` | Come back to child pose, or lie down on the floor to rest. Breathe. | Postura: Rest |

## Yogui dice · gratis (prueba)

| Archivo | Texto | Nota |
|---|---|---|
| `en/yogui_prefix.mp3` | Yogui says | Se dice antes de cada postura cuando «Yogui dice». |
| `en/yogui_mountain.mp3` | Mountain pose |  |
| `en/yogui_star.mp3` | Star pose |  |
| `en/yogui_tree.mp3` | Tree pose |  |
| `en/yogui_child.mp3` | Child pose |  |
| `en/yogui_cat.mp3` | Cat pose |  |
| `en/yogui_cow.mp3` | Cow pose |  |
| `en/yogui_dog.mp3` | Downward dog |  |
| `en/yogui_ragdoll.mp3` | Rag doll pose |  |
| `en/yogui_warrior.mp3` | Warrior two |  |
| `en/yogui_dancer.mp3` | Dancer pose |  |
| `en/yogui_boat.mp3` | Boat pose |  |
| `en/yogui_bridge.mp3` | Bridge pose |  |
| `en/yogui_cierre_01.mp3` | One last round, no tricks. There is no “Yogui says” here: just listen and feel. | Última ronda tranquila (fuera del juego). Voz más suave y despacio. |
| `en/yogui_cierre_02.mp3` | Open your arms like a star. |  |
| `en/yogui_cierre_03.mp3` | Now, slowly grow like a tree. |  |
| `en/yogui_cierre_04.mp3` | And to finish, put one hand in your pocket, or imagine you have one. Imagine you have a little friend stone there, the one from Wednesday or one you imagine. You can take it with you and remember this pause whenever you like. |  |

## Tense and Release · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/tensa_01.mp3` | Lie down if you can, close your eyes and do the last wiggles that your body may need. We will squeeze and release some parts of our body. |  |
| `en/tensa_02.mp3` | Start with your feet and toes, squeeze them as much as you can… and now release them. Feel how relaxed your feet are now. Say it to yourself: “My feet are relaxed.” |  |
| `en/tensa_03.mp3` | Squeeze your legs as much as you can… and now release them. Feel how heavy your legs are on the ground. Say it to yourself: “My legs are relaxed.” |  |
| `en/tensa_04.mp3` | Squeeze your belly as much as you can… and now release it. Feel how soft and relaxed your belly is. Say it to yourself: “My belly is relaxed.” |  |
| `en/tensa_05.mp3` | Squeeze your hands as much as you can into fists, squeeze your arms very tight… and now release your hands and arms. Feel how relaxed they are now. Say it to yourself: “My arms and hands are relaxed.” |  |
| `en/tensa_06.mp3` | Squeeze your face, eyes and mouth as much as you can… and now release and relax all the muscles of your face. Feel how relaxed your face is. Say it to yourself: “My face is relaxed.” |  |
| `en/tensa_07.mp3` | Pause and review all the body parts that are relaxed now. “My feet and legs are relaxed, my belly is relaxed, my arms and hands are relaxed, my face is relaxed, I am relaxed.” |  |
| `en/tensa_08.mp3` | Now slowly take a deep breath, knees to chest, roll on your back a little bit from side to side, roll onto one side, gently open your eyes and slowly sit down. Breathe! |  |

## The Treasure · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/tesoro_01.mp3` | There was a little frog that was looking for a Treasure. |  |
| `en/tesoro_02.mp3` | The Treasure was hidden somewhere in the forest. |  |
| `en/tesoro_03.mp3` | When she met the giraffe, she asked her where the Treasure was, but the giraffe did not know where it was. |  |
| `en/tesoro_04.mp3` | Then she asked the lion, but he did not know either. |  |
| `en/tesoro_05.mp3` | Finally she met a frog, and the frog told her that she should go to the river: “There you will find the most beautiful Treasure.” |  |
| `en/tesoro_06.mp3` | So she went to the riverside and took a look at the water… and guess what she saw? |  |
| `en/tesoro_07.mp3` | Her own reflection in the water. That was the Treasure, the most beautiful one. |  |
| `en/tesoro_08.mp3` | Remember you are the most beautiful Treasure that one can find. |  |

## The Starfish · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/estrella_01.mp3` | We start lying on the floor. Make sure there is enough space to spread your arms and legs. |  |
| `en/estrella_02.mp3` | Did you know that starfish breathe through the center of their body? She eats from her center, and she moves from her center. |  |
| `en/estrella_03.mp3` | Let's pretend we are now like starfish. |  |
| `en/estrella_04.mp3` | First, place your hands on your belly. Breathe in: feel your hands going up. Breathe out: feel your hands going down. |  |
| `en/estrella_05.mp3` | Now stretch your arms and legs, as if you were just waking up. |  |
| `en/estrella_06.mp3` | Breathe in and stretch, as if your arms, neck and legs were the starfish arms. Breathe out and relax your arms and legs. Repeat the same for at least five breaths. |  |

## The Red Balloon · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/globo_01.mp3` | Find a comfortable position. Make the last movements you need: shake your legs, your arms, roll your shoulders. |  |
| `en/globo_02.mp3` | Now take a deep breath and breathe out. Close your eyes and breathe. |  |
| `en/globo_03.mp3` | Imagine you are looking at the sky, and you see a balloon coming to you. It is a red balloon. |  |
| `en/globo_04.mp3` | It has a string that comes down to you. Take the string. As you take it, you feel your feet coming off the floor. |  |
| `en/globo_05.mp3` | The balloon takes you up, high in the sky. You are flying now, and you can see a beautiful landscape from up there. |  |
| `en/globo_06.mp3` | You are now at your most favourite place. Only you know what this place is like. |  |
| `en/globo_07.mp3` | The balloon takes you down. What can you see? What sounds can you hear? Can you smell anything? |  |
| `en/globo_08.mp3` | Breathe and enjoy. You are so happy to be at your favourite place. Breathe. |  |
| `en/globo_09.mp3` | Now you are ready to leave. You take your happiness with you. Here is the red balloon again: hold the string. |  |
| `en/globo_10.mp3` | The balloon is bringing you back now. Breathe. |  |
| `en/globo_11.mp3` | You have already arrived, and you say goodbye to the red balloon. You are so happy and thankful for this amazing trip. Take a deep breath in and out. |  |
| `en/globo_12.mp3` | You can now start moving slowly. Roll to one side, slowly open your eyes and sit down. |  |

## Life cycle of a butterfly · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/ciclo_01.mp3` | First, explain the life cycle of the butterfly. Now we are going to play the butterfly cycle with yoga poses. |  |
| `en/ciclo_02.mp3` | Egg: child's pose. |  |
| `en/ciclo_03.mp3` | Caterpillar: knees, chest and chin on the floor, and hips high. Try shuffling forwards like a caterpillar moving. |  |
| `en/ciclo_04.mp3` | Cocoon: lying on your side in a banana shape, with your arms reaching over your head. |  |
| `en/ciclo_05.mp3` | Butterfly: sit with your legs in butterfly pose, with your arms sweeping up and down, doing butterfly breathing. |  |
| `en/ciclo_06.mp3` | Cosmic egg: knees pulled into your chest, feet lifted off the floor, balancing on your sit bones. |  |
| `en/ciclo_07.mp3` | Caterpillar: shuffle on the floor, or move up and down in cobra pose. |  |
| `en/ciclo_08.mp3` | Cocoon: legs up against the wall, or shoulder stand prep. |  |
| `en/ciclo_09.mp3` | Butterfly: cobbler pose with your feet lifted off the floor, soles of the feet together, balancing on your sit bones. Three to four year olds can lie on their back with the soles of their feet together. |  |

## My name · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/nombre_01.mp3` | First, think of a gesture that could represent your name. |  |
| `en/nombre_02.mp3` | Sitting in a circle, show your gesture to the rest of the group. |  |
| `en/nombre_03.mp3` | Now pay attention: do you remember the other children's gestures? |  |
| `en/nombre_04.mp3` | Now do the same with yoga poses: think of one to three yoga poses that could represent your name, and show them to the group. |  |
| `en/nombre_05.mp3` | A little challenge: do you remember the other children's yoga poses for each name? |  |

## Drum drum · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/drum_01.mp3` | Drum your body parts. |  |
| `en/drum_02.mp3` | Start, for example, by drumming your thighs twice, then one clap. |  |
| `en/drum_03.mp3` | Continue with the rest of the body parts, and create a kind of percussion rhythm. |  |
| `en/drum_04.mp3` | You can also add some students playing small percussion instruments, like egg shakers or rain sticks. |  |

## Rain · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/lluvia_01.mp3` | We are going to make a pretend rain storm by making noises with our body, while not saying anything. |  |
| `en/lluvia_02.mp3` | Snap your fingers or cluck your tongue to make raindrops. |  |
| `en/lluvia_03.mp3` | Now it is raining faster: tap your hands on your thighs. |  |
| `en/lluvia_04.mp3` | The wind blows: rub your hands together. |  |
| `en/lluvia_05.mp3` | There is thunder: stamp each foot on the floor one time. |  |
| `en/lluvia_06.mp3` | And lightning: clap your hands over your head. |  |
| `en/lluvia_07.mp3` | Alternate between wind, rain, thunder and lightning, to create a storm. |  |
| `en/lluvia_08.mp3` | Now the storm is ending. Slow it down, and end with a few raindrops. |  |
| `en/lluvia_09.mp3` | May love rain down on us, may love surround us, may love grow through us. |  |
| `en/lluvia_10.mp3` | May peace rain down on us, may peace surround us, may peace grow through us. |  |
| `en/lluvia_11.mp3` | May chocolate rain down on us, may chocolate surround us, may chocolate grow through us. You can change the last line and enjoy the laughs. |  |

## Moon salutation · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/saludoluna_01.mp3` | Moon salutation: to calm down and ground the mind. Do each pose slowly, and breathe gently. |  |
| `en/saludoluna_02.mp3` | Mountain pose: stand with your feet together and your arms by your sides. Strong and calm. |  |
| `en/saludoluna_03.mp3` | Standing side bend: stretch your arms up and lean to one side, then to the other. |  |
| `en/saludoluna_04.mp3` | Goddess pose: legs wide apart and knees bent. |  |
| `en/saludoluna_05.mp3` | Star pose: feet apart and arms open wide. |  |
| `en/saludoluna_06.mp3` | Triangle pose: with your legs apart, bring one hand down toward your leg and reach the other up to the sky. |  |
| `en/saludoluna_07.mp3` | Side angle pose: bend your front knee and stretch one arm over your head. |  |
| `en/saludoluna_08.mp3` | Runner pose: one foot forward and one back, in a lunge. |  |
| `en/saludoluna_09.mp3` | Malasana squat: sink down into a squat, with your hands together in front of your chest. |  |
| `en/saludoluna_10.mp3` | Runner pose, with the other leg in front. |  |
| `en/saludoluna_11.mp3` | Side angle pose, on the other side. |  |
| `en/saludoluna_12.mp3` | Triangle pose, on the other side. |  |
| `en/saludoluna_13.mp3` | Star pose again. |  |
| `en/saludoluna_14.mp3` | Goddess pose again. |  |
| `en/saludoluna_15.mp3` | Standing side bend, to one side and then the other. |  |
| `en/saludoluna_16.mp3` | And back to mountain pose. Repeat the sequence at least three times, paying attention to the rhythm of your breathing: inhale, exhale. |  |

## A taste of the Moon · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/sabor_01.mp3` | This is based on the book “A taste of the Moon”. You may introduce the activity by reading the book first. We start with the Moon salutation. |  |
| `en/sabor_02.mp3` | We start with the turtle, in child pose. As she could not reach the Moon, she asked the elephant for help. |  |
| `en/sabor_03.mp3` | The elephant: make groups of four, two pairs facing each other. In pairs, hold each other by the shoulders and give your hands to the pair in front. Bend forward, with your heads in the middle. |  |
| `en/sabor_04.mp3` | But they were not able to reach the Moon, so they called the giraffe. Stand on tiptoes with your arms stretched up to the sky. |  |
| `en/sabor_05.mp3` | They still could not reach it, so they called the zebra and the fox. Mimic a zebra eating grass and a fox howling at the Moon, in upward dog pose. |  |
| `en/sabor_06.mp3` | They were still not able to catch the Moon, so they called the lion. Roar if you want to. |  |
| `en/sabor_07.mp3` | They could feel they were getting closer, but the Moon seemed to move further away, so they called the monkey and the mouse. Stand in mountain pose, move like a monkey, and sink down to malasana with your hands as if you were eating a piece of the Moon. |  |
| `en/sabor_08.mp3` | Relaxation. Lie down, or sit with your eyes closed or open, and imagine you are eating a little piece of the Moon. What does it taste like to you? |  |
| `en/sabor_09.mp3` | To finish, talk a little about the importance of working together and asking for help when we need it. |  |

## Mindful listening · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/escucha_01.mp3` | Mindful listening. Sit comfortably and close your eyes. We are going to listen very carefully. |  |
| `en/escucha_02.mp3` | Notice something that you can hear inside the classroom. |  |
| `en/escucha_03.mp3` | Now, notice something that you can hear outside the classroom. |  |
| `en/escucha_04.mp3` | Now, notice something that you can hear out in the street. |  |
| `en/escucha_05.mp3` | And finally, notice something that you can hear inside yourself. Maybe your breath, or your heartbeat. |  |
| `en/escucha_06.mp3` | Open your eyes slowly. Talk with your classmates about what you heard each time. |  |
| `en/escucha_07.mp3` | If you like, draw some of the things you listened to. |  |

## Trace your palm · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/palma_01.mp3` | Trace your palm. You need paper, pencils, colour pencils, markers or crayons, and stickers; 3D ones are even better. |  |
| `en/palma_02.mp3` | Place your open hand on the paper and trace around it with a pencil. |  |
| `en/palma_03.mp3` | Cut out your paper hand. |  |
| `en/palma_04.mp3` | Decorate around each finger with colours or stickers. |  |
| `en/palma_05.mp3` | Now you can use this hand for the finger breathing. |  |
| `en/palma_06.mp3` | If you like, close your eyes and trace each finger with your other finger. Notice the colours or the texture of the stickers as you breathe. |  |

## Mindfulness to the senses · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/sentidos_01.mp3` | Mindfulness to the senses. We are going to use our senses to be here and now. Breathe slowly. |  |
| `en/sentidos_02.mp3` | I can see. Look around you and notice three things that you can see. |  |
| `en/sentidos_03.mp3` | I can feel and touch. Touch something close to you: your clothes, the table, your hands. Is it soft, rough, cold or warm? |  |
| `en/sentidos_04.mp3` | I can hear. Close your eyes and listen to the sounds around you. |  |
| `en/sentidos_05.mp3` | I can smell. Breathe in through your nose and notice what smells there are. |  |
| `en/sentidos_06.mp3` | Open your eyes and share with your classmates what you noticed with each sense. |  |

## Happy moments · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/felices_01.mp3` | Happy moments. We are going to think about the things that make us happy. |  |
| `en/felices_02.mp3` | Close your eyes and think of something that makes you happy. Breathe slowly and smile. |  |
| `en/felices_03.mp3` | Now draw at least three things that make you happy. |  |
| `en/felices_04.mp3` | Share your drawing with your classmates and tell them why those things make you happy. |  |

## Super powers · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/poderes_01.mp3` | Super powers. We are going to discover six super powers. If you can, have some yellow or white pompoms at hand. |  |
| `en/poderes_02.mp3` | The popcorn popper. Place a pompom, which is the popcorn, in your cocoon hands. Pop it up and catch it in your butterfly hands. Repeat and repeat: this is a mindful activity. |  |
| `en/poderes_03.mp3` | Tightrope walking. Place a pompom on your head and walk the tightrope without letting it fall. Try walking backwards too. |  |
| `en/poderes_04.mp3` | Balance clown in tree pose. You can place a pompom on your head. |  |
| `en/poderes_05.mp3` | The clapping seal. Get on your tummy and into cobra pose, the seal. Push your hands off the mat and try to clap them together. |  |
| `en/poderes_06.mp3` | The fire breathing man. Take a deep breath and blow out through your mouth into a tube, such as a decorated paper roll or a straw. Make the flames dance! |  |
| `en/poderes_07.mp3` | Elephant breath. Stand with your feet wide apart and your arms dangling in front of you, hands clasped like an elephant’s trunk. As you breathe in deeply through your nose, raise your arms up high above your head. Then slowly swing your arms down again as you breathe out through your mouth. |  |

## Imaginary ball · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/pelota_01.mp3` | Imaginary ball. We are going to pass a ball that does not exist. Make a circle. |  |
| `en/pelota_02.mp3` | Throw it with one hand and catch it with one hand. |  |
| `en/pelota_03.mp3` | Throw it with two hands and catch it with two hands. |  |
| `en/pelota_04.mp3` | Kick it and catch it, or kick it back. |  |
| `en/pelota_05.mp3` | Throw it with your elbow and catch it, or throw it back with your knee. |  |
| `en/pelota_06.mp3` | Keep trying different body parts. |  |
| `en/pelota_07.mp3` | Try different paces too: fast, and slow motion. |  |

## Shopping yoga list · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/compra_01.mp3` | Shopping yoga list. A memory game in a circle. The first child starts: “I go shopping and I buy a banana.” |  |
| `en/compra_02.mp3` | The next one adds another item and repeats the ones before: “I went shopping and I bought a banana and a puppy.” |  |
| `en/compra_03.mp3` | Each child adds an item to the shopping list and repeats the items told before: a banana, a puppy, an airplane… |  |
| `en/compra_04.mp3` | Add a yoga pose for each item. All the kids do the poses every time the shopping list is retold. |  |
| `en/compra_05.mp3` | Let’s see how long we can keep the game going: this is a sign of resilience. |  |
| `en/compra_06.mp3` | End the game when you notice most kids can’t remember the items on your very long shopping list. |  |

## Obstacles game · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/obstaculos_01.mp3` | Obstacles game. Three challenges of balance and breathing. |  |
| `en/obstaculos_02.mp3` | Clown balancing on horse. Put your clown nose on and balance on a block in bird or airplane pose, warrior three. |  |
| `en/obstaculos_03.mp3` | Cannon pose. Stand tall with feet firmly on the floor. Stand on one leg. Reach behind and grab the opposite leg. Bend forward at the hips. Reach forward with your free hand if you can. Try to stay balanced. |  |
| `en/obstaculos_04.mp3` | Blowing balloon breath. Sitting in a comfortable position, place your hands around your mouth as if you were about to blow up a balloon. Take a deep breath in through the nose, and as you slowly exhale through your mouth, spread your hands out as if you were blowing up a giant balloon. |  |
| `en/obstaculos_05.mp3` | Hold your hand position as you inhale again, and then spread your hands further as you exhale. Do that three times. |  |
| `en/obstaculos_06.mp3` | Now tie your balloon and release it up to the sky. |  |

## Yoga freeze · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/stop_01.mp3` | Yoga freeze. It is a statue game: we move around, and when we hear “stop”, we freeze in the yoga pose that was named. |  |
| `en/stop_02.mp3` | Move around the room as you like: walk, dance or jump gently. |  |
| `en/stop_03.mp3` | The leader names a yoga pose. For example: mountain pose. |  |
| `en/stop_04.mp3` | And says: “Stop!” Everyone freezes in that pose, still like a statue. Breathe and hold the pose for a few seconds. |  |
| `en/stop_05.mp3` | Start moving again. Now another pose is named: tree pose. |  |
| `en/stop_06.mp3` | And again: “Stop!” Frozen in tree pose. Then try star pose and warrior pose. |  |
| `en/stop_07.mp3` | After a few rounds, let the children be the ones to name the pose and call stop. |  |

## My Tree House · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/casa_01.mp3` | Imagine the most beautiful tree in the world, the one that you like the most. It could be a palm tree or an oak, whatever you wish. |  |
| `en/casa_02.mp3` | Is it a high tree or a short one? With many branches or just a few? |  |
| `en/casa_03.mp3` | Imagine that you build a house on the highest part of the tree. Use all the tools that you need to build your own place. |  |
| `en/casa_04.mp3` | Now you got it, it is ready! Go up to your house in the tree. You can bring your favourite toy with you, or even a stone. |  |
| `en/casa_05.mp3` | Imagine now all that you can see from the top of your house in the tree. What can you see? Maybe a whole city, an immense ocean or a forest. You are so high that you can even touch the sky. |  |
| `en/casa_06.mp3` | Can you smell anything? It could be the sea, the trees, or maybe the rain that has just fallen. |  |
| `en/casa_07.mp3` | Imagine that you are lying down in the space that you have built yourself. There are many cozy and comfortable cushions. Lie down. |  |
| `en/casa_08.mp3` | Can you hear maybe the wind? Or the leaves when the wind is blowing? Or an animal? |  |
| `en/casa_09.mp3` | Be aware of how safe and comfortable you feel here. How nice it is to feel this way! Breathe. Nothing can harm you in the house in the tree. |  |
| `en/casa_10.mp3` | Now you can start going down from your house in the tree. You can come back any time you wish: you only need to close your eyes and imagine your favourite place. |  |
| `en/casa_11.mp3` | Slowly open your eyes and breathe deeply. Pay attention to the sounds around you. Can you hear any? Thank you. |  |

## Calm Jar · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/botella_01.mp3` | Mix all the ingredients in the plastic bottle. |  |
| `en/botella_02.mp3` | Make sure it is well sealed. |  |
| `en/botella_03.mp3` | Shake the bottle. |  |
| `en/botella_04.mp3` | And observe. Observe the glitter. |  |
| `en/botella_05.mp3` | Like your thoughts, sometimes they are agitated. |  |
| `en/botella_06.mp3` | But as you breathe and pause, your thoughts settle down. |  |
| `en/botella_07.mp3` | In the same way, the glitter flows down to the bottom of the bottle. |  |
| `en/botella_08.mp3` | Breathe. And observe. |  |

## Butterfly Salutation · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/mariposa_01.mp3` | Butterfly up. Breathe in and stretch your arms up, like open wings. |  |
| `en/mariposa_02.mp3` | Butterfly down. Breathe out and lower your open arms to the sides. |  |
| `en/mariposa_03.mp3` | Rag doll. Fold forward and let your body hang, nice and floppy. |  |
| `en/mariposa_04.mp3` | Jump back. Step or jump your feet back. |  |
| `en/mariposa_05.mp3` | Plank. Body straight like a board, resting on hands and feet. |  |
| `en/mariposa_06.mp3` | Upward dog. Chest forward and look up, arms straight. |  |
| `en/mariposa_07.mp3` | Downward dog. Push your hips up and make a triangle. |  |
| `en/mariposa_08.mp3` | Jump forward. Step or jump forward, towards your hands. |  |
| `en/mariposa_09.mp3` | Rag doll. Floppy again, like a rag doll. |  |
| `en/mariposa_10.mp3` | Butterfly up. Rise slowly with your arms open, like wings. |  |
| `en/mariposa_11.mp3` | Namaste. Bring your hands together in front of your heart and breathe. Thank you. |  |

## The Boat · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/barco_01.mp3` | Four boats. Let us try four different boats. In each one, hold for three to five breaths. |  |
| `en/barco_02.mp3` | Sailboat. Sit, lift your legs and reach your arms forward, like sails. |  |
| `en/barco_03.mp3` | Fast boat. Lean back a little with your legs very straight, like a speedboat. |  |
| `en/barco_04.mp3` | Small boat. Bend your knees and hold them with your hands, nice and small. |  |
| `en/barco_05.mp3` | Catamaran. Two hulls, one boat: open your legs in a V and stretch your arms to the sides. |  |
| `en/barco_06.mp3` | Rest. Hug your knees and breathe. You sailed very well. |  |

## Wind Blows · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/viento_01.mp3` | Stand in tree pose, with your hands up like branches. |  |
| `en/viento_02.mp3` | The wind blows and shakes the leaves and branches to one side… and to the other. What kind of tree are you? Do you have fruit? |  |
| `en/viento_03.mp3` | In pairs: one tickles gently with a feather. How long can you stay in tree? |  |
| `en/viento_04.mp3` | Swap turns. Now the other one tickles. |  |
| `en/viento_05.mp3` | We make a forest in a circle. Standing on one foot, breathe five times. |  |
| `en/viento_06.mp3` | Change feet and breathe five more times. |  |
| `en/viento_07.mp3` | Lower your hands slowly. You are a strong, calm tree. |  |

## Red Light Green Light Yoga · pack completo

| Archivo | Texto | Nota |
|---|---|---|
| `en/semaforo_green.mp3` | Green light: walk! |  |
| `en/semaforo_yellow.mp3` | Yellow light: run! |  |
| `en/semaforo_red_0.mp3` | Red light: freeze in triangle pose! |  |
| `en/semaforo_red_1.mp3` | Red light: freeze in tree pose! |  |
| `en/semaforo_red_2.mp3` | Red light: freeze in eagle pose! |  |
| `en/semaforo_red_3.mp3` | Red light: freeze in chair pose! |  |
| `en/semaforo_red_4.mp3` | Red light: freeze in dancer pose! |  |

---
Total: 502 frases (41 actividades).
