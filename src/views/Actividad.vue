<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Consideraciones para la manipulación y verificación del estado de los especímenes recolectados',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la comprensión y aplicación sobre la gestión de información, la preservación e identificación, el almacenamiento y transporte, y la verificación de integridad de los especímenes biológicos recolectados.',
      barajarPreguntas: true,
      titulo_aprobado: '¡EXCELENTE!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué acción fortalece la trazabilidad de un espécimen biológico desde su recolección en campo hasta su incorporación en una colección?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Asignar un código único y mantenerlo consistente en la etiqueta, libreta de campo y base de datos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Cambiar el código de identificación en cada etapa del laboratorio para diferenciar los procesos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Registrar únicamente el nombre común del organismo sin incluir datos geográficos ni temporales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Almacenar los registros de campo por separado sin vincularlos al recipiente de la muestra.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que mantener un código único y uniforme en todos los soportes documentales garantiza el seguimiento y la trazabilidad del espécimen.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 2,
          texto:
            'De acuerdo con el Decreto 1376 de 2013, ¿cuáles son algunos de los datos básicos inherentes que deben acompañar al material biológico recolectado?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El costo de los insumos, la marca de los equipos y el número de fotografías tomadas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La información taxonómica, localidad de colecta, altitud, coordenadas geográficas, fecha y datos del colector.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Únicamente el nombre del laboratorio receptor y la temperatura del cuarto de almacenamiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El inventario general de toda la colección y el cronograma anual de salidas de campo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica los datos básicos establecidos por la normativa para contextualizar científicamente y documentar cada espécimen recolectado.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 3,
          texto:
            'En la gestión de información biológica, ¿a qué categoría pertenecen datos como la longitud corporal, el sexo, la edad y el estado de desarrollo de un organismo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Datos ambientales.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Datos geográficos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Datos biológicos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Datos temporales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Distingue que los datos biológicos describen las características morfológicas y atributos propios del organismo recolectado.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 4,
          texto:
            'Durante una jornada de muestreo, ¿qué tipo de fuente de información constituyen las libretas de campo, las etiquetas y los registros directos de coordenadas?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Fuentes secundarias.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Fuentes terciarias de archivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Fuentes bibliográficas externas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Fuentes primarias.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Comprende que las fuentes primarias proporcionan información obtenida directamente durante la observación, recolección o manipulación en campo.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 5,
          texto:
            '¿Cuál criterio de gestión de información exige comprobar que el código registrado en la etiqueta de una muestra coincida exactamente con el de la base de datos?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Consistencia.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Pertinencia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Clasificación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Temporalidad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que la consistencia asegura que los datos coincidan entre los diferentes documentos y sistemas utilizados.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 6,
          texto:
            '¿Qué estándar internacional establece términos y campos comunes para describir e intercambiar registros de biodiversidad como el nombre científico, fecha y localidad?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Audubon Core.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Darwin Core (DwC).',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Dublin Core.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'EML (Ecological Metadata Language).',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que Darwin Core (DwC) estandariza los términos básicos para documentar y compartir registros de biodiversidad.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 7,
          texto:
            'Si durante una revisión especializada se determina una nueva especie para un espécimen ya catalogado, ¿qué acción corresponde en el historial de modificaciones?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Eliminar por completo el registro original para evitar confusiones en el catálogo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Crear un nuevo código de colección y descartar la etiqueta de campo inicial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Registrar la actualización taxonómica junto con su motivo y responsable, conservando la identificación anterior.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Omitir el cambio en la base de datos hasta realizar una nueva recolección en campo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que conservar los antecedentes y documentar los motivos y responsables de cada cambio fortalece la trazabilidad documental.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 8,
          texto:
            '¿Cuál es la principal diferencia entre la conservación preliminar y la preservación de especímenes biológicos?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La conservación preliminar utiliza únicamente congelación profunda y la preservación solo secado al aire.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La conservación preliminar es definitiva en el museo y la preservación solo se aplica en campo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'No existe diferencia técnica, pues ambos términos describen exactamente el mismo procedimiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La conservación preliminar aplica medidas temporales tras la colecta, mientras la preservación usa métodos físicos o químicos para evitar la descomposición a mediano o largo plazo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Diferencia las medidas temporales de protección inmediata en campo frente a los tratamientos físicos o químicos destinados a estabilizar el material.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 9,
          texto:
            '¿Qué método de preservación es el más adecuado para ejemplares botánicos destinados a incorporarse a un herbario?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Preservación por secado mediante prensas y materiales absorbentes.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Inmersión permanente en formol concentrado sin secado previo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Congelación a -80 °C en tubos criogénicos sin prensado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Montaje directo en alfileres entomológicos sin deshidratación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que el prensado y secado con materiales absorbentes mantiene las estructuras vegetales óptimas para colecciones de herbario.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 10,
          texto:
            'Para conservar tejidos destinados a análisis moleculares o estudios genéticos, ¿qué método de preservación y almacenamiento se recomienda aplicar?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Secado al sol sobre papel absorbente a temperatura ambiente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Preservación por congelación a temperaturas bajo cero en equipos especializados.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Montaje en seco dentro de cajas de madera sin control térmico.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Exposición prolongada a soluciones fijadoras que degraden los ácidos nucleicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que las temperaturas bajo cero preservan la estabilidad molecular de componentes como el ADN y el ARN.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 11,
          texto:
            'Antes de manipular especímenes recolectados para aplicar una técnica de preservación, ¿qué actividad debe realizarse primero en la preparación de insumos?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ubicar los frascos directamente en las estanterías definitivas de la colección.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Mezclar todas las soluciones preservantes disponibles en un solo contenedor.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Identificar los requerimientos según el grupo biológico, el objetivo del estudio y el método establecido.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Descartar las etiquetas de campo para reemplazarlas por notas verbales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que reconocer las necesidades del grupo biológico y el protocolo orienta la selección adecuada de materiales y sustancias.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 12,
          texto:
            '¿Cuál es la función principal del rotulado en el manejo de especímenes biológicos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Decorar los frascos y cajas de almacenamiento para facilitar su exhibición pública.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Sustituir por completo el registro de datos en las libretas de campo y bases de datos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Indicar únicamente el precio comercial de los recipientes utilizados en el laboratorio.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Incorporar información clara y resistente en etiquetas asociadas a la muestra para mantener su identidad y correspondencia documental.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Reconoce que un rotulado legible y resistente previene confusiones y vincula físicamente cada espécimen con sus registros.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 13,
          texto:
            "En un sistema de codificación como 'ENT-0025', ¿qué representa el segmento de letras 'ENT'?",
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El prefijo de colección que identifica la colección o el tipo de registro.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La fecha exacta en la que se realizó la captura en campo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La altitud sobre el nivel del mar del sitio de muestreo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El nombre científico completo de la especie recolectada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Distingue que el prefijo institucional permite identificar la colección biológica a la que pertenece el ejemplar.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 14,
          texto:
            '¿Qué técnica de identificación taxonómica consiste en consultar herramientas estructuradas mediante preguntas o características observables contrastantes para determinar una familia o género?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Análisis morfométrico con calibrador digital.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Uso de claves taxonómicas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Preservación en medio líquido.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Embalaje de contención múltiple.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica que las claves taxonómicas guían paso a paso la determinación del grupo biológico mediante caracteres observables.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 15,
          texto:
            'Al transportar recipientes de vidrio con especímenes conservados en medio líquido, ¿qué tipo de embalaje evita el contacto directo entre frascos y absorbe vibraciones?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Carpetas abiertas de cartulina sin protección lateral.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Bolsas plásticas flexibles sin separadores internos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Embalaje con material amortiguador, como separadores de espuma entre recipientes.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Cajas entomológicas diseñadas exclusivamente para insectos secos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que los materiales amortiguadores y separadores previenen golpes, fracturas y derrames durante el traslado.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 16,
          texto:
            '¿En qué consiste el embalaje de contención múltiple utilizado para reducir riesgos de fugas o exposición durante el transporte?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Guardar varios especímenes de distintas localidades sueltos dentro de un mismo frasco.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Transportar las muestras sin tapa para permitir la ventilación constante del preservante.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Utilizar únicamente una caja de cartón corrugado sin sellado interno.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Disponer varias barreras de protección: un recipiente primario cerrado dentro de un envase secundario estanco y un embalaje exterior resistente.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Reconoce que las barreras sucesivas de contención protegen tanto el material biológico como al personal y el entorno ante posibles derrames.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 17,
          texto:
            'En Colombia, ¿qué norma establece el Salvoconducto Único Nacional en Línea (SUNL) para amparar la movilización de especímenes de la diversidad biológica cuando aplica?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Resolución 1909 de 2017.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Decreto 1496 de 2018.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Resolución 773 de 2021.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Decreto 1079 de 2015.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Identifica la normativa ambiental colombiana que regula el salvoconducto para el transporte legal de especímenes silvestres.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 18,
          texto:
            'Cuando se manipulan o transportan sustancias preservantes químicas peligrosas, ¿qué sistema normativo adoptado por el Decreto 1496 de 2018 orienta su clasificación y etiquetado de peligros?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El estándar Darwin Core (DwC).',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El Sistema Globalmente Armonizado (SGA).',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El Sistema de Información sobre Biodiversidad (SiB).',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El protocolo de prensado botánico.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Reconoce que el Sistema Globalmente Armonizado (SGA) permite identificar peligros químicos mediante etiquetas y fichas de datos de seguridad.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 19,
          texto:
            'Durante la verificación de integridad en una colección húmeda, ¿qué variable resulta crítica revisar periódicamente para evitar la desecación del espécimen?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La cantidad de alfileres entomológicos disponibles en el gabinete.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El grosor del papel periódico usado en las prensas botánicas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Las condiciones y el nivel del líquido preservante dentro del recipiente.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El color de las carpetas de cartón del herbario.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            'Comprende que verificar el nivel y estado del líquido preservante asegura que el espécimen permanezca cubierto y estable.',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
        {
          id: 20,
          texto:
            '¿Cuál es la diferencia fundamental entre las actividades de monitoreo y verificación de las condiciones de preservación?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El monitoreo solo se hace una vez al año y la verificación nunca requiere registros escritos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El monitoreo consiste en desechar muestras antiguas y la verificación en recolectar nuevas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Son términos idénticos que se aplican únicamente durante el transporte aéreo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El monitoreo realiza observaciones y mediciones periódicas, mientras la verificación compara esos resultados con criterios técnicos para determinar si son adecuados.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            'Distingue el seguimiento periódico de variables (monitoreo) de la evaluación frente a parámetros técnicos establecidos (verificación).',
          mensaje_incorrecto:
            'La respuesta no es correcta. Revise el contenido del componente formativo y vuelva a intentarlo.',
        },
      ],
      mensaje_final_aprobado:
        '¡Excelente! Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
