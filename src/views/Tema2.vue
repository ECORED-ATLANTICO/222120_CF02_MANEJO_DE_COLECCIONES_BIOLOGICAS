<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Preservación, conservación e identificación de especímenes

    .bloque-texto-g.bg-color-06.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/img01.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El manejo adecuado de los especímenes biológicos requiere aplicar procedimientos técnicos que respondan a las características de cada grupo de organismos y a los objetivos del estudio. Durante estas actividades, es fundamental considerar las condiciones del material recolectado, los recursos disponibles y los protocolos establecidos, con el fin de prevenir alteraciones que puedan afectar su integridad y utilidad científica. Estas prácticas contribuyen al desarrollo de procesos organizados, seguros y responsables, fortaleciendo la calidad del material destinado a las colecciones biológicas.

    separador
    
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Fundamentos y métodos de preservación y conservación preliminar

    
    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-2.p-0
          figure
            img(src="@/assets/curso/tema2/img02.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0.bg-color-01.px-5.py-4
          p.mb-0 Después de la recolección, los especímenes biológicos pueden experimentar cambios físicos, químicos y biológicos que afectan sus características originales. Por esta razón, es necesario aplicar procedimientos adecuados a las particularidades de cada organismo, las condiciones del entorno y los objetivos del estudio. Estas actividades permiten reducir el deterioro del material y mantener sus características de interés científico hasta su procesamiento e incorporación a una colección biológica.
  
  

    .row.mb-lg-5.mb-4.justify-content-center
      .col-lg-5.col-md-12.mb-0.mb-lg-0.order-2.order-lg-2.h-100
        //- .container.h-100
        //- .bg-color-02.p-4.br-15
        p.mb-0 Mientras que la conservación preliminar corresponde al conjunto de medidas temporales que se aplican durante o inmediatamente después de la recolección para mantener los especímenes en condiciones adecuadas hasta realizar su preparación o tratamiento definitivo. Incluye el control de las condiciones ambientales, la protección física y el manejo cuidadoso del material.

      .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02.p-3.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img03.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 La preservación de especímenes biológicos comprende la aplicación de métodos físicos o químicos destinados a evitar o reducir la descomposición y las alteraciones del material biológico. Su finalidad es mantener las estructuras y características necesarias para su identificación, análisis y estudio científico.
  

    p.mb-5 Aunque ambos procesos se complementan, presentan diferencias en su finalidad y aplicación.

    .row.mb-5.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 3.
          span Finalidad y aplicación de los métodos de preservación y conservación preliminar
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Aspecto
                th Preservación
                th Conservación preliminar
            tbody
              tr
                td Finalidad
                td Reducir la descomposición y mantener las características de interés científico.
                td Prevenir alteraciones mientras se realiza el procesamiento posterior.
              tr
                td Aplicación
                td Mediante procedimientos físicos o químicos seleccionados según el espécimen.
                td Mediante medidas temporales de protección y control.
              tr
                td Duración
                td Puede ser temporal o prolongada, según el método.
                td Generalmente corresponde al periodo entre la recolección y el tratamiento posterior.
              tr
                td Ejemplo
                td Conservar determinados invertebrados en una solución de etanol apropiada.
                td Mantener temporalmente muestras vegetales protegidas del calor y la deshidratación.

    .container
      .titulo-con-imagen.mb-4(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Principios fundamentales
  
    p.mb-5 Para seleccionar y aplicar un procedimiento adecuado, es importante considerar los siguientes principios:

    .bg-full-width.bg-fondo-2
      .row.justify-content-center.cursor-pointer.mb-4.mb-lg-5
        .col-xl-4.col-lg-6.col-md-8.mb-4
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img04.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Integridad del espécimen
              p.mb-2 Proteger las estructuras y características necesarias para su estudio.
              p.mb-0 #[strong Ejemplo:] evitar la deformación de un insecto durante su manipulación.

        .col-xl-4.col-lg-6.col-md-8.mb-4
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img05.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Compatibilidad del método
              p.mb-2 Seleccionar procedimientos acordes con el grupo biológico y el objetivo del estudio.
              p.mb-0 #[strong Ejemplo:] utilizar prensado para preparar ejemplares botánicos destinados a un herbario.

        .col-xl-4.col-lg-6.col-md-8.mb-4
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img06.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Prevención del deterioro
              p.mb-2 Reducir la exposición a factores que favorecen la descomposición.
              p.mb-0 #[strong Ejemplo:] proteger una muestra del calor excesivo y de la humedad no controlada.

        .col-xl-4.col-lg-6.col-md-8.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img07.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Protección contra la contaminación
              p.mb-2 Evitar el contacto con sustancias o materiales que puedan alterar la muestra.
              p.mb-0 #[strong Ejemplo:] utilizar recipientes limpios y adecuados para muestras destinadas a análisis moleculares.

        .col-xl-4.col-lg-6.col-md-8.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img08.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Seguridad en el manejo
              p.mb-2 Aplicar medidas de protección frente a riesgos biológicos, químicos y físicos.
              p.mb-0 #[strong Ejemplo:] utilizar elementos de protección personal al manipular preservantes.

        .col-xl-4.col-lg-6.col-md-8.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema2/img43.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Correspondencia documental
              p.mb-2 Mantener vinculados el espécimen y la información sobre su tratamiento.
              p.mb-0 #[strong Ejemplo:] registrar el código de identificación y el método aplicado.

      .container
        .titulo-con-imagen.mb-5(data-aos="fade-right")
          .titulo-con-imagen__fondo
            img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
            h3.titulo-con-imagen__texto Métodos de preservación de especímenes biológicos
      
      .bg-full-width.bg-fondo-00.px-5.py-4
        img(src="@/assets/curso/tema2/img44.png", alt="")
      .row.justify-content-center.align-items-center.z-2.mb-4
        .col-lg-10(data-aos="fade-right")
          p.banner-text Es un proceso técnico que permite determinar el procedimiento más adecuado para mantener las características físicas, morfológicas, anatómicas o genéticas del material recolectado. Esta decisión debe considerar el grupo biológico, el estado del espécimen, su tamaño, la sensibilidad al deterioro y los objetivos del estudio. Asimismo, es necesario evaluar las condiciones ambientales, la disponibilidad de equipos e insumos, los tiempos de almacenamiento y los protocolos establecidos por la colección biológica. 

    p.mb-4 A continuación, se presentan los principales métodos de preservación utilizados en el manejo de especímenes biológicos, de acuerdo con sus características y finalidades.

    .row.mb-lg-4.mb-3.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema2/img09.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Preservación en medio líquido")
            p.mb-3 Utilizar soluciones apropiadas para reducir el deterioro y mantener estructuras biológicas.
            p.mb-0 #[strong Ejemplo:] preservar determinados invertebrados en recipientes con etanol de concentración definida por el protocolo.

          .tarjeta(titulo="Preservación por secado")
            p.mb-3 Reducir la humedad del material para limitar su deterioro.
            p.mb-0 #[strong Ejemplo:] secar ejemplares botánicos mediante prensas y materiales absorbentes para su incorporación a un herbario.

          .tarjeta(titulo="Preservación por refrigeración")
            p.mb-3 Mantener temporalmente las muestras a temperaturas controladas para disminuir determinados procesos de deterioro.
            p.mb-0 #[strong Ejemplo:] refrigerar una muestra de tejido mientras se procesa, siempre que el protocolo lo permita.

          .tarjeta(titulo="Preservación por congelación")
            p.mb-3 Utilizar temperaturas bajo cero para conservar determinados materiales biológicos.
            p.mb-0 #[strong Ejemplo:] almacenar tejidos destinados a investigaciones moleculares en equipos de congelación adecuados.

          .tarjeta(titulo="Preservación mediante fijación química")
            p.mb-3 Aplicar sustancias que estabilizan estructuras celulares y tejidos, de acuerdo con procedimientos especializados.
            p.mb-0 #[strong Ejemplo:] fijar determinados especímenes zoológicos cuando el estudio requiere conservar su estructura anatómica.

          .tarjeta(titulo="Preservación en seco mediante montaje")
            p.mb-3 Preparar y mantener especímenes en soportes que permitan conservarlos y examinarlos.
            p.mb-0 #[strong Ejemplo:] montar insectos adultos de determinados grupos en alfileres entomológicos, después de su preparación.
  
  
    separador
    
    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Preparación de insumos y aplicación de técnicas de preservación
  
    .container
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema2/img10.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 El manejo adecuado del material biológico recolectado requiere desarrollar actividades organizadas y cuidadosas que respondan a las características de cada espécimen y a los objetivos del estudio. Durante este proceso, es fundamental considerar las condiciones de trabajo, los recursos disponibles y las recomendaciones técnicas establecidas, con el fin de prevenir alteraciones que comprometan la integridad y calidad del material. Estas acciones favorecen el cumplimiento de los protocolos, la seguridad del personal y la conservación del valor científico de los especímenes destinados a las colecciones biológicas.
  
  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Preparación de insumos
  
  
    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema2/img11.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 Es el conjunto de actividades técnicas orientadas a seleccionar, revisar, acondicionar y organizar los materiales, sustancias, instrumentos y equipos necesarios para aplicar los métodos de preservación de especímenes biológicos. Su finalidad es garantizar que los recursos se encuentren disponibles, en condiciones adecuadas y sean compatibles con las características del organismo y los objetivos del estudio.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img12.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 En el manejo de colecciones biológicas, una preparación apropiada permite reducir los riesgos de contaminación, deterioro, pérdida de muestras y errores durante los procedimientos. Asimismo, favorece la seguridad del personal, el uso eficiente de los recursos y el cumplimiento de los protocolos técnicos establecidos.
  
  
    p.mb-4 Los insumos deben seleccionarse de acuerdo con el grupo biológico, el método de preservación y las condiciones requeridas para mantener la integridad del material recolectado. A continuación, se describen los insumos más utilizados en este proceso:

    
    .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 4.
          span Tipos de insumos en la preservación de muestras
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema2/img13.png", alt="La figura presenta, mediante siete recuadros organizados en dos filas, los principales insumos necesarios para desarrollar adecuadamente la preservación de especímenes biológicos. A través de imágenes, descripciones breves y ejemplos visuales, muestra los recursos empleados para manipular, proteger, identificar y mantener el material recolectado en condiciones apropiadas. En conjunto, destaca la importancia de seleccionar y disponer de elementos adecuados que permitan prevenir el deterioro, reducir los riesgos de contaminación y garantizar la seguridad durante las actividades técnicas de conservación en colecciones biológicas.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema2/img14.png", alt="La figura presenta, mediante siete recuadros organizados en dos filas, los principales insumos necesarios para desarrollar adecuadamente la preservación de especímenes biológicos. A través de imágenes, descripciones breves y ejemplos visuales, muestra los recursos empleados para manipular, proteger, identificar y mantener el material recolectado en condiciones apropiadas. En conjunto, destaca la importancia de seleccionar y disponer de elementos adecuados que permitan prevenir el deterioro, reducir los riesgos de contaminación y garantizar la seguridad durante las actividades técnicas de conservación en colecciones biológicas.")
  
  
  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Procedimiento para la preparación de insumos
  
    .bloque-texto-g.bg-color-08.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/img15.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Este procedimiento debe responder a las características del grupo biológico, el estado del material recolectado, los objetivos del estudio y los protocolos establecidos por la colección científica. Asimismo, requiere verificar la limpieza, compatibilidad, disponibilidad y funcionamiento de los materiales, instrumentos, sustancias y equipos, así como las condiciones de seguridad del área de trabajo. Su adecuada ejecución permite prevenir daños, contaminación, pérdida de información y errores operativos, contribuyendo a mantener la integridad y el valor científico de los especímenes. La preparación debe realizarse antes de manipular los especímenes, siguiendo una secuencia que facilite la organización del trabajo y reduzca errores durante las actividades.
  
    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img16.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Identificar los requerimientos
            p.mb-2.text-center Reconocer el grupo biológico, el objetivo del estudio y el método de preservación establecido.
            ul.lista-ul.mb-0
              li.mb-0
                i.lista-ul__vineta
                span Grupo biológico.
              li.mb-0
                i.lista-ul__vineta
                span Objetivo del estudio.
              li.mb-0
                i.lista-ul__vineta
                span Método de preservación.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img17.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Seleccionar los insumos
            p.mb-2.text-center Determinar los materiales, instrumentos, sustancias y equipos necesarios para el procedimiento.
            p.mb-0.text-center #[strong Ejemplo:] Etanol 70 % (v/v).

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img18.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Verificar las condiciones
            p.mb-0.text-center Comprobar la limpieza, integridad, compatibilidad y funcionamiento de los elementos seleccionados.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img19.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Acondicionar los materiales
            p.mb-2.text-center Disponer recipientes, soportes, equipos y soluciones previamente preparadas o autorizadas, según el protocolo.
            p.mb-0.text-center #[strong Ejemplo:] Etanol 70 % (v/v).

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img20.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Preparar la identificación
            p.mb-2.text-center Organizar etiquetas y códigos que permitan mantener la correspondencia entre cada espécimen y su documentación.
            p.mb-0.text-center #[strong Ejemplo:] ESP-000245.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img21.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Organizar el área de trabajo
            p.mb-0.text-center Distribuir los insumos de manera segura, evitando interferencias y posibles fuentes de contaminación.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img22.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Realizar la verificación final
            p.mb-2.text-center Confirmar que los recursos estén completos, correctamente identificados y listos para iniciar el procedimiento.
            ul.lista-ul.mb-0
              li.mb-0
                i.lista-ul__vineta
                span Insumos completos.
              li.mb-0
                i.lista-ul__vineta
                span Identificación correcta.
              li.mb-0
                i.lista-ul__vineta
                span Listos para el uso.

  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Aplicación de técnicas de preservación
  
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema2/img24.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La aplicación de técnicas de preservación abarca la ejecución de procedimientos físicos o químicos destinados a mantener las características de los especímenes biológicos después de su recolección, reduciendo los procesos de deterioro que pueden afectar su integridad y utilidad científica. Estas actividades requieren utilizar los insumos previamente preparados, seguir los protocolos técnicos y considerar las particularidades de cada grupo biológico, el estado del material y los objetivos del estudio.
  
  
    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema2/img25.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Durante su desarrollo, es fundamental manipular cuidadosamente los especímenes, controlar las condiciones de trabajo y verificar que los procedimientos aplicados sean compatibles con las características que se desean conservar. Una aplicación adecuada permite disponer de material confiable para posteriores actividades de identificación, análisis e incorporación a colecciones biológicas.
  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Procedimiento general para aplicar las técnicas de preservación
  
    p.mb-4 La aplicación de los métodos debe desarrollarse mediante una secuencia organizada que permita proteger el material biológico y mantener la correspondencia con sus registros.

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-9.mb-0.mb-lg-0
        .crd.crd--avatarHorizontal.crd--first.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img45.svg", alt="A.").img-badge
            .col
              h5 Verificar el espécimen
              p Revisar sus características, estado físico, identificación y condiciones de recepción.

        .crd.crd--avatarHorizontal.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img46.svg", alt="B.").img-badge
            .col
              h5 Confirmar la técnica seleccionada
              p Comprobar que el método establecido sea compatible con el grupo biológico y el objetivo del estudio.

        .crd.crd--avatarHorizontal.crd--three.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img47.svg", alt="C.").img-badge
            .col
              h5 Acondicionar el material
              p Preparar el espécimen para facilitar su tratamiento, evitando manipulaciones innecesarias.

        .crd.crd--avatarHorizontal.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img48.svg", alt="D.").img-badge
            .col
              h5 Aplicar la técnica
              p Ejecutar el procedimiento de preservación siguiendo las instrucciones y condiciones del protocolo técnico.

        .crd.crd--avatarHorizontal.crd--last.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img49.svg", alt="E.").img-badge
            .col
              h5 Controlar las condiciones
              p Verificar los factores que puedan afectar el resultado, como temperatura, humedad, concentración del preservante o condiciones de secado.

        .crd.crd--avatarHorizontal.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img50.svg", alt="F.").img-badge
            .col
              h5 Identificar y registrar
              p Relacionar el código del espécimen con la técnica aplicada, la fecha, los insumos utilizados y el responsable.

        .crd.crd--avatarHorizontal.crd--four.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img51.svg", alt="G.").img-badge
            .col
              h5 Verificar el resultado
              p Observar el estado del material y comprobar que no presente alteraciones atribuibles al procedimiento.

        .crd.crd--avatarHorizontal.crd--fin.py-3
          .row.align-items-center
            .col-auto
              figure
                img(src="@/assets/curso/tema2/img52.svg", alt="H.").img-badge
            .col
              h5 Ubicar el material preservado
              p Trasladar el espécimen al espacio de almacenamiento correspondiente, manteniendo las condiciones establecidas y su identificación.

      .col-lg-3.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema2/img26.png", data-aos="zoom-in", alt="").mx-auto

    separador
    
    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.3 Rotulado, codificación e identificación de especímenes
  
  
    .container
      .row.mb-lg-5.mb-5.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema2/img27.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-3.p-4
          p.mb-0 Durante el manejo de especímenes biológicos, es fundamental garantizar que cada muestra conserve una relación clara y verificable con la información obtenida desde su recolección hasta su incorporación a una colección científica. Para ello, se requiere aplicar procedimientos organizados que permitan evitar confusiones, pérdidas de información y errores durante la manipulación, preservación y almacenamiento del material. Estas acciones contribuyen a fortalecer la trazabilidad, facilitar el seguimiento de los especímenes y mantener la confiabilidad de los registros asociados a su estudio y conservación.
  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Rotulado de especímenes biológicos
  
    .row.align-items-center.mb-3
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema2/img28.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 El rotulado de especímenes biológicos es el procedimiento donde se incorpora información de identificación en etiquetas que se fijan o asocian a las muestras recolectadas, sus recipientes o soportes de conservación. Su finalidad es facilitar el reconocimiento del material biológico y mantener la correspondencia entre cada espécimen y los datos registrados durante su recolección, manipulación, preservación y almacenamiento.
  
    p.mb-4 En las colecciones biológicas, el rotulado adecuado permite prevenir confusiones, reducir el riesgo de pérdida de información y facilitar las actividades de clasificación, consulta y seguimiento. Para ello, las etiquetas deben contener datos claros, legibles y verificables, utilizando materiales resistentes a las condiciones de conservación.

    .row.justify-content-center.align-items-center.z-2.mb-5.mb-lg-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 5.
          span Ejemplo de rotulado de espécimen biológico
        img(data-aos="fade-up", src="@/assets/curso/tema2/img29.png", alt="La figura presenta un ejemplo práctico del rotulado de un espécimen biológico, representado por un insecto conservado en una colección científica. A través de una etiqueta central y varios recuadros explicativos conectados mediante líneas, se muestra cómo organizar la información necesaria para reconocer el ejemplar y relacionarlo con sus registros. En conjunto, destaca la importancia de mantener datos claros, completos y verificables que permitan garantizar la identificación, procedencia, trazabilidad y confiabilidad de los especímenes durante su manejo y conservación.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema2/img53.png", alt="La figura presenta un ejemplo práctico del rotulado de un espécimen biológico, representado por un insecto conservado en una colección científica. A través de una etiqueta central y varios recuadros explicativos conectados mediante líneas, se muestra cómo organizar la información necesaria para reconocer el ejemplar y relacionarlo con sus registros. En conjunto, destaca la importancia de mantener datos claros, completos y verificables que permitan garantizar la identificación, procedencia, trazabilidad y confiabilidad de los especímenes durante su manejo y conservación.")

  
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Codificación e identificación de especímenes biológicos
  
  
    .row.mb-lg-5.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema2/img30.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        p.mb-3 La codificación e identificación de especímenes biológicos comprende dos procedimientos complementarios que permiten reconocer, diferenciar y organizar el material recolectado, manteniendo su relación con la información científica y documental. Aunque ambos contribuyen a la trazabilidad de las colecciones biológicas, cumplen funciones distintas.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema2/img31.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 La codificación permite asignar una referencia única a cada espécimen o unidad de colección, mientras que la identificación busca determinar su pertenencia a un grupo biológico mediante el análisis de sus características y la consulta de fuentes especializadas.
  
  
    p.mb-4 Su aplicación adecuada facilita la organización de los especímenes, previene confusiones entre muestras, favorece la consulta de registros y fortalece la confiabilidad de la información utilizada en actividades de investigación y conservación.

    .bloque-texto-g.bg-color-08.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/img32.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La codificación es el procedimiento mediante el cual se asigna un identificador único a un espécimen, muestra o unidad de colección, de acuerdo con el sistema establecido por la institución responsable. Este identificador permite diferenciar el material de otros ejemplares, relacionarlo con sus registros y mantener su seguimiento durante las etapas de manipulación, preservación, almacenamiento y consulta.

    p.mb-4 Un código puede estar compuesto por letras, números o una combinación de ambos. Su estructura depende de los criterios de organización de cada colección biológica.
  
    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema2/img33.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.col-md-12.mb-0.mb-lg-0
        SlyderF(columnas="col-lg-6 col-xl-6 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img34.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Identificador único
            p.mb-2.text-center Código que permite diferenciar un espécimen de los demás.
            p.mb-0.text-center #[strong Ejemplo:] ENT-0025.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img35.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Prefijo de colección
            p.mb-2.text-center Conjunto de letras que identifica la colección o el tipo de registro.
            p.mb-0.text-center #[strong Ejemplo:] ENT = colección entomológica.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img36.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Número consecutivo
            p.mb-2.text-center Secuencia numérica que individualiza cada registro dentro del sistema.
            p.mb-0.text-center #[strong Ejemplo:] 0025, 0026, 0027.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img37.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Correspondencia documental
            p.mb-2.text-center Relación del mismo código con etiqueta, libreta, formato y base de datos.
            p.mb-0.text-center #[strong Ejemplo:] ENT-0025 aparece en todos los soportes.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema2/img38.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Control institucional
            p.mb-2.text-center Reglas para asignar códigos sin repetirlos y mantener el orden del registro.
            p.mb-0.text-center #[strong Ejemplo:] revisar códigos existentes antes de crear uno nuevo.
  
    p.mb-4 La identificación es el proceso técnico mediante el cual se examinan las características de un organismo para determinar el grupo taxonómico al que pertenece, utilizando criterios científicos, instrumentos de observación y fuentes especializadas. Dependiendo de la información disponible, puede establecerse una identificación a nivel de familia, género, especie u otra categoría taxonómica.

    .container.h-100
      .row.align-items-center.bg-color-02-degrade.p-3.mb-5.br-15.h-100
        .col-lg-auto.d-none.d-lg-flex
          img.d-none.d-lg-flex(src="@/assets/curso/tema2/img39.svg", style="max-width: 90px").mx-auto
        .col-lg
          p.mb-0 Este procedimiento requiere observar las estructuras y características pertinentes del espécimen, contrastarlas con información confiable y documentar el resultado. Cuando no existen elementos suficientes para alcanzar una identificación específica, debe registrarse el nivel taxonómico que pueda sustentarse. A continuación, se presentan las principales técnicas que facilitan este proceso y contribuyen a una clasificación taxonómica adecuada.
  
  
    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema2/img40.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Observación morfológica
              p.mb-2 Examinar estructuras externas que permitan diferenciar organismos.
              p.mb-0 #[strong Ejemplo:] observar la forma de las antenas y los élitros de un escarabajo.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Análisis morfométrico
              p.mb-2 Medir dimensiones o proporciones relevantes para comparar especímenes.
              p.mb-0 #[strong Ejemplo:] registrar la longitud corporal de un insecto.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Uso de claves taxonómicas
              p.mb-2 Consultar herramientas especializadas que orientan la determinación mediante características observables.
              p.mb-0 #[strong Ejemplo:] utilizar una clave para reconocer la familia de un insecto.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Comparación con material de referencia
              p.mb-2 Contrastar el espécimen con ejemplares previamente identificados y documentados.
              p.mb-0 #[strong Ejemplo:] comparar una muestra botánica con ejemplares de un herbario.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Consulta de literatura científica
              p.mb-2 Revisar descripciones, ilustraciones y publicaciones taxonómicas pertinentes.
              p.mb-0 #[strong Ejemplo:] consultar una revisión especializada para distinguir especies de un mismo género.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Análisis molecular
              p.mb-2 Utilizar información genética cuando el objetivo y los recursos del estudio lo requieren.
              p.mb-0 #[strong Ejemplo:] comparar secuencias de ADN para apoyar una identificación taxonómica.
  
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
                texto="Cada muestra cuenta: información, preservación y valor científico"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
              )
  
  
</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
    mostrarIndicador: true,
  }),
}
</script>

<style lang="sass"></style>
