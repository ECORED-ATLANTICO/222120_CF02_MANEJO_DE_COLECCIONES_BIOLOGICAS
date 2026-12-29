<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Verificación de integridad y condiciones de preservación


    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema4/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Durante las diferentes etapas de manejo de los especímenes biológicos, es fundamental mantener un seguimiento cuidadoso que permita reconocer oportunamente posibles alteraciones y prevenir situaciones que comprometan su valor científico. Para ello, se requiere desarrollar actividades organizadas, apoyadas en criterios técnicos y protocolos institucionales, que faciliten la identificación de novedades y la toma de decisiones oportunas. Estas acciones contribuyen a fortalecer la calidad de los procesos, proteger el material recolectado y garantizar su disponibilidad para futuras actividades de identificación, análisis e investigación.

    separador
    
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Variables y criterios de integridad de especímenes y datos asociados

    .bloque-texto-g.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Durante el manejo y conservación de especímenes biológicos, es fundamental realizar un seguimiento cuidadoso que permita reconocer oportunamente posibles alteraciones y garantizar la confiabilidad de la información obtenida. Para ello, se requiere desarrollar actividades de observación, revisión y seguimiento, apoyadas en procedimientos técnicos y protocolos institucionales. Estas acciones contribuyen a prevenir el deterioro del material, identificar inconsistencias en los registros y respaldar su adecuada conservación, facilitando su posterior identificación, análisis y aprovechamiento científico en las colecciones biológicas.



    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema4/img03.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Las variables y criterios de integridad permiten establecer los aspectos que deben observarse y las condiciones que deben cumplirse para comprobar el estado de los especímenes y la confiabilidad de sus datos asociados. Su aplicación facilita la detección de alteraciones, el reconocimiento de inconsistencias y la identificación de situaciones que requieren atención, de acuerdo con el grupo biológico, los objetivos del estudio y los protocolos técnicos establecidos.

    p.mb-5 Para desarrollar este proceso, es importante diferenciar dos elementos:

    .row.justify-content-center.cursor-pointer.mb-4.mb-lg-5
      .col-xl-6.col-lg-6.col-md-12.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/img04.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Variables de integridad
            p.mb-0 Características o condiciones del espécimen que pueden observarse, medirse o registrarse para reconocer posibles cambios.

      .col-xl-6.col-lg-6.col-md-12.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/img05.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Criterios de integridad
            p.mb-0 Parámetros o referencias técnicas utilizados para determinar si las características observadas son adecuadas para la conservación y el estudio del material biológico.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Variables de integridad de especímenes biológicos

    p.mb-5 Las variables permiten reconocer las condiciones en las que se encuentran los especímenes después de su recolección, manipulación, preservación o almacenamiento. Su selección depende del grupo biológico y de las características que deben mantenerse para garantizar su utilidad científica.


    .bg-full-width.bg-fondo-2
      .row.justify-content-center.align-items-center.mb-5
        .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
          figure
            img(src="@/assets/curso/tema4/img06.png", data-aos="zoom-in", alt="")
        .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
          TabsA.color-acento-botones
            .tarjeta.color-acento-botones--borde.p-4(titulo="Estado físico").align-content-center
              p.mb-3 Permite reconocer daños, fracturas, deformaciones o desprendimientos de estructuras.
              p.mb-0 #[strong Ejemplo:] comprobar que las alas y antenas de un insecto montado permanezcan completas.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Características morfológicas").align-content-center
              p.mb-3 Facilita la observación de estructuras externas e internas necesarias para identificar el espécimen.
              p.mb-0 #[strong Ejemplo:] verificar que una muestra botánica conserve las características de sus hojas y flores.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Coloración").align-content-center
              p.mb-3 Permite identificar modificaciones visibles que pueden relacionarse con deterioro o exposición a condiciones inadecuadas.
              p.mb-0 #[strong Ejemplo:] observar cambios de color en un ejemplar entomológico.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Estado de hidratación").align-content-center
              p.mb-3 Facilita reconocer alteraciones asociadas con la pérdida o acumulación de humedad, según el método de preservación.
              p.mb-0 #[strong Ejemplo:] detectar desecación no prevista en un espécimen conservado en líquido.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Presencia de contaminantes").align-content-center
              p.mb-3 Permite identificar elementos extraños, residuos o crecimiento de organismos que puedan comprometer la muestra.
              p.mb-0 #[strong Ejemplo:] observar presencia de hongos en una lámina de herbario.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Condiciones del preservante").align-content-center
              p.mb-3 Facilita comprobar el estado, nivel y características de la solución utilizada para conservar determinados materiales.
              p.mb-0 #[strong Ejemplo:] revisar que un espécimen permanezca cubierto por el líquido preservante, cuando el protocolo lo requiera.

            .tarjeta.color-acento-botones--borde.p-4(titulo="Integridad molecular").align-content-center
              p.mb-3 Permite determinar el estado de componentes como el ADN o el ARN mediante análisis específicos, cuando corresponda.
              p.mb-0 #[strong Ejemplo:] evaluar la calidad del ADN extraído de una muestra destinada a investigación genética.



      .row.justify-content-center.mb-5
        .col-lg-10.mb-lg-0
          .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
            p.mb-0 No todas las variables se aplican a todos los especímenes. Por ejemplo, el estado de hidratación y las condiciones del preservante tienen particular importancia en determinadas colecciones húmedas, mientras que la presencia de plagas y los daños estructurales son relevantes en las colecciones secas.



      .container
        .titulo-con-imagen.mb-5(data-aos="fade-right")
          .titulo-con-imagen__fondo
            img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
            h3.titulo-con-imagen__texto Criterios para verificar la integridad de los especímenes

    p.mb-5 Una vez reconocidas las variables, es necesario establecer criterios que permitan interpretar las observaciones y determinar si el material presenta condiciones apropiadas para su conservación y estudio.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 7.
          span Criterios para verificar la integridad de los especímenes
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Criterio
                th Descripción
            tbody
              tr
                td Conservación de estructuras
                td Verificar que el espécimen mantenga las partes necesarias para su identificación o análisis.
              tr
                td Ausencia de deterioro significativo
                td Identificar alteraciones que puedan comprometer el valor científico del material.
              tr
                td Compatibilidad de las condiciones de preservación
                td Comprobar que el tratamiento y las condiciones de conservación correspondan a las necesidades del espécimen.
              tr
                td Estabilidad de las características
                td Comparar el estado actual del material con los registros o evaluaciones anteriores.
              tr
                td Protección frente a contaminantes
                td Verificar que las muestras permanezcan protegidas de agentes externos que puedan alterar sus características.
              tr
                td Correspondencia con el objetivo del estudio
                td Evaluar si las características conservadas permiten desarrollar los análisis previstos.

    p.mb-5 Estos criterios deben interpretarse según el estado inicial del espécimen y el propósito de su conservación. Una muestra puede presentar daños previos a su ingreso a la colección y conservar valor científico si dichos daños están documentados y no impiden el estudio previsto.



    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Integridad de los datos asociados a los especímenes biológicos

    p.mb-4 La integridad no se limita al estado físico del material. También comprende la calidad y confiabilidad de la información que permite conocer su procedencia, identificación, recolección y condiciones de manejo.


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema4/img07.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 La integridad de los datos asociados hace referencia al mantenimiento de registros completos, coherentes, verificables y protegidos frente a modificaciones no autorizadas o pérdidas de información. Su finalidad es garantizar que los documentos físicos y digitales correspondan con los especímenes conservados y puedan utilizarse como soporte de futuras investigaciones.

    .row.justify-content-center.align-items-center.mb-3
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-lg-3 p-2")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img09.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Completitud
            p.mb-0.text-center Comprobar que los registros contengan la información requerida por la colección.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img12.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Exactitud
            p.mb-0.text-center Revisar que los datos correspondan con la información obtenida y las fuentes originales.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img11.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Consistencia
            p.mb-0.text-center Verificar que no existan contradicciones entre diferentes registros del mismo espécimen.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img08.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Trazabilidad
            p.mb-0.text-center Mantener el historial de las actividades y modificaciones efectuadas sobre la información.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img10.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Legibilidad y accesibilidad
            p.mb-0.text-center Garantizar que los documentos puedan consultarse e interpretarse correctamente.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img13.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Autenticidad
            p.mb-0.text-center Comprobar la procedencia de los datos y la identificación de sus responsables.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema4/img14.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Protección de la información
            p.mb-0.text-center Prevenir pérdidas, alteraciones no autorizadas o eliminación accidental de registros.
  

    separador
    
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Monitoreo y verificación de las condiciones de preservación

    .row.align-items-center.mb-4
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema4/img15.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 El monitoreo y la verificación de las condiciones de preservación permiten realizar un seguimiento sistemático del material biológico para comprobar que los tratamientos aplicados continúen siendo adecuados y que los especímenes mantengan las características necesarias para su identificación, análisis y conservación.

    p.mb-5 Aunque estas actividades se complementan, tienen propósitos diferentes:


    .row.justify-content-center.cursor-pointer.mb-4.mb-lg-5
      .col-xl-6.col-lg-6.col-md-12.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/img15.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Monitoreo
            p.mb-0 Realizar observaciones, mediciones y registros periódicos para identificar cambios en las condiciones de preservación.

      .col-xl-6.col-lg-6.col-md-12.mb-4.mb-xl-0
        .crd_hover_txt(@mouseover="mostrarIndicador = false")
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema4/img16.png", alt="")
          .crd_hover_txt--body
            h4.mb-3 Verificación
            p.mb-0 Comparar los resultados obtenidos con los criterios técnicos establecidos para determinar si el material y sus condiciones de conservación son adecuados.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Aspectos que deben monitorearse durante la preservación

    .container
      .row.mb-5.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema4/img17.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-4
          p.mb-0 El seguimiento debe adaptarse al grupo biológico, el tratamiento aplicado y las características que se desean conservar. Por ejemplo, las colecciones húmedas requieren revisar las condiciones del medio preservante, mientras que las colecciones secas demandan especial atención al estado físico del material y a posibles señales de deterioro.



    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 7.
          span Aspectos de monitoreo
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema4/img18.png", alt="La figura presenta los principales aspectos que deben revisarse durante el monitoreo de las condiciones de preservación de especímenes biológicos. Su diseño circular muestra un ejemplar conservado en el centro, rodeado de siete recuadros conectados mediante líneas de diferentes colores. Cada recuadro incluye una imagen representativa y una breve explicación que facilita comprender las actividades de seguimiento. En conjunto, destaca la importancia de realizar revisiones periódicas para identificar posibles alteraciones, prevenir el deterioro y mantener la integridad y el valor científico del material biológico.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema4/img19.png", alt="La figura presenta los principales aspectos que deben revisarse durante el monitoreo de las condiciones de preservación de especímenes biológicos. Su diseño circular muestra un ejemplar conservado en el centro, rodeado de siete recuadros conectados mediante líneas de diferentes colores. Cada recuadro incluye una imagen representativa y una breve explicación que facilita comprender las actividades de seguimiento. En conjunto, destaca la importancia de realizar revisiones periódicas para identificar posibles alteraciones, prevenir el deterioro y mantener la integridad y el valor científico del material biológico.")

  
    .row.mb-lg-3.mb-4.justify-content-center
      .col-lg-10.col-md-12.mb-0.mb-lg-0
        .container.h-100
          .row.bg-fondo-03.br-15.p-0.h-100.justify-content-center.align-content-center
            .col-md-8.col-lg-3.mb-2.mb-lg-0.order-2.order-lg-2.p-lg-0.p-3.d-none.d-lg-block
              figure
                img(src="@/assets/curso/tema2/img41.png", data-aos="fade-right").w-md-50.mx-md-auto
            .col-lg-7.order-1.order-lg-1.p-4.p-lg-4
              h4 ¿Sabías que?
              p(data-aos="fade-left").mb-4 A continuación, lo invitamos a consultar el siguiente pódcast:
              TarjetaAudio.color-acento-contenido.bg-color-white.mb-0(
                texto="Proteger para conservar: almacenamiento, transporte y verificación"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast2.mp3')"
              )


</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    mostrarIndicador: true,
    mostrarIndicadorTarjetaAudio: true,
  }),
}
</script>

<style lang="sass"></style>
