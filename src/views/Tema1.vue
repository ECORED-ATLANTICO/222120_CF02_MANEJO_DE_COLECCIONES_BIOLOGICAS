<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Gestión de información de especímenes biológicos
    
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img01.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text La información obtenida durante la recolección y manipulación de especímenes biológicos es fundamental para garantizar su identificación, seguimiento y aprovechamiento científico. Por ello, es necesario aplicar procedimientos que permitan registrar, organizar y conservar los datos relacionados con cada muestra, desde su obtención hasta su incorporación a una colección biológica. Estas actividades facilitan la consulta de los registros, fortalecen la trazabilidad y contribuyen a mantener la correspondencia entre el material recolectado y la información que documenta su procedencia, características y condiciones de manejo. 

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Fundamentos, fuentes y criterios de gestión de información

    .bloque-texto-g.bg-color-01.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img02.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión de información de especímenes biológicos comprende los procedimientos mediante los cuales se recopilan, registran, clasifican, organizan, verifican y conservan los datos asociados al material biológico recolectado. Su finalidad es garantizar que cada espécimen mantenga información suficiente y confiable sobre su procedencia, identificación, características y condiciones de obtención, facilitando su consulta, trazabilidad y aprovechamiento científico.

    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img03.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 En las colecciones biológicas, el valor de un espécimen no depende únicamente de sus características físicas, sino también de la información que permite relacionarlo con su entorno y con los procedimientos aplicados durante su recolección. Por esta razón, es fundamental utilizar fuentes confiables, seleccionar datos pertinentes y establecer criterios de organización que aseguren la correspondencia entre el material biológico y sus registros documentales.


    .row.mb-lg-5.mb-5.justify-content-center
      .col-lg-6.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        //- .container.h-100
        .bg-color-02.p-4.br-15
          p.mb-0 Un espécimen biológico no debe considerarse únicamente como un organismo o material físico. Su valor científico depende también de los datos que permiten contextualizarlo y relacionarlo con el lugar, el momento y las condiciones en las que fue recolectado. Por esta razón, la información asociada constituye un componente fundamental para la documentación y utilización de las colecciones científicas (Muñoz García #[em et al.], 2017).

      .col-lg-6.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-03.p-3.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img04.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 De acuerdo con el Decreto 1376 de 2013, la información asociada a los especímenes comprende datos básicos inherentes al material recolectado, entre ellos la información taxonómica con el mayor nivel de detalle posible, la localidad de colecta, la altitud, las coordenadas geográficas, la fecha de recolección y los datos del colector (MADS, 2013).


    .container
      .titulo-con-imagen.mb-4(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Fundamentos de la gestión de información

    p.mb-2 La información asociada a los especímenes biológicos puede organizarse en diferentes categorías, según su naturaleza y finalidad. Esta clasificación permite reconocer los datos necesarios para documentar las muestras y facilita su posterior incorporación a los sistemas de información.

    p.mb-4 Para facilitar su organización y manejo, la información puede agruparse en las siguientes categorías:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img05.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos taxonómicos").align-content-center
            p.mb-3 Corresponden a la información utilizada para identificar y clasificar los organismos recolectados. Incluyen el nombre científico, la familia, el género, la especie y, cuando se encuentre disponible, la identificación realizada por el especialista.
            p.mb-0 #[strong Ejemplo:] identificación científica de un anfibio recolectado.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos geográficos").align-content-center
            p.mb-3 Permiten establecer la ubicación del sitio de procedencia del espécimen. Comprenden el país, departamento, municipio, localidad, coordenadas geográficas y altitud.
            p.mb-0 #[strong Ejemplo:] municipio, localidad y ubicación geográfica del sitio de recolección.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos temporales").align-content-center
            p.mb-3 Registran el momento en que se realizó la observación o recolección. Incluyen fecha y, cuando sea necesario, hora de colecta.
            p.mb-0 #[strong Ejemplo:] fecha y hora de obtención de una muestra vegetal.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos biológicos").align-content-center
            p.mb-3 Describen las características del organismo o material recolectado, como grupo biológico, sexo, edad, estado de desarrollo, características morfológicas y tipo de muestra.
            p.mb-0 #[strong Ejemplo:] longitud corporal y estado reproductivo de un espécimen.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos ambientales").align-content-center
            p.mb-3 Permiten contextualizar las condiciones del entorno donde se obtuvo el espécimen, incluyendo características del hábitat y condiciones del sitio de muestreo.
            p.mb-0 #[strong Ejemplo:] tipo de cobertura vegetal y condiciones ambientales del sitio.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Datos de colecta y manejo").align-content-center
            p.mb-3 Documentan quién realizó la recolección, qué procedimiento utilizó, qué materiales se emplearon y cuáles fueron las condiciones de preservación, almacenamiento y transporte.
            p.mb-0 #[strong Ejemplo:] nombre del colector, método de recolección y preservante utilizado.


    .bg-full-width.bg-fondo-2
      .row.justify-content-center.mb-5
        .col-lg-10.mb-lg-0
          .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
            p.mb-0 Esta clasificación facilita la organización de los registros y permite relacionar la información documental con el material biológico conservado. La integración de estos datos es fundamental para garantizar la trazabilidad y el aprovechamiento científico de los especímenes (Villarreal #[em et al.], 2004; Muñoz García #[em et al.], 2017).


      .container
        .titulo-con-imagen.mb-5(data-aos="fade-right")
          .titulo-con-imagen__fondo
            img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
            h3.titulo-con-imagen__texto Tipos de fuentes 
      
      .container
        .row.mb-lg-4.mb-4.justify-content-center.align-items-center.bg-color-04
          .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
            figure
              img(src="@/assets/curso/tema1/img06.png", data-aos="zoom-in").mx-auto
          .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
            p.mb-0 En los procesos de recolección, identificación y preservación de especímenes biológicos, la información puede proceder de diferentes fuentes. Reconocer su origen permite organizar los datos, establecer su utilidad y mantener la correspondencia entre los especímenes y los registros que documentan sus características y condiciones de colecta. 
      
      p.mb-5 Según su procedencia, pueden clasificarse en:

      .row.justify-content-center.cursor-pointer.mb-4.mb-lg-5
        .col-xl-6.col-lg-6.col-md-10.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .indicador--hover(v-if="mostrarIndicador")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema1/img07.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Primaria
              p.mb-2 Proporcionan información obtenida directamente durante las actividades de observación, recolección, identificación o manipulación de especímenes biológicos. Permiten documentar las características originales del material y las condiciones en las que fue obtenido.
              p.mb-0 #[strong Ejemplo:] libretas de campo, formatos de muestreo, etiquetas, fotografías y registros de coordenadas geográficas.

        .col-xl-6.col-lg-6.col-md-10.mb-4.mb-xl-0
          .crd_hover_txt(@mouseover="mostrarIndicador = false")
            .crd_hover_txt--img
              figure
                img(src="@/assets/curso/tema1/img08.png", alt="")
            .crd_hover_txt--body
              h4.mb-3 Secundaria
              p.mb-2 Reúnen información previamente documentada que puede consultarse para complementar, contrastar o contextualizar los registros de campo. Facilitan la recuperación de antecedentes y la comparación con información científica existente.
              p.mb-0 #[strong Ejemplo:] catálogos de colecciones biológicas, bases de datos institucionales, informes científicos, inventarios de biodiversidad y documentos técnicos.


     

    .row.justify-content-center.mb-4
      .col-lg-10.mb-lg-0
        .cajon.bg-color-02-degrade.px-5.py-4.h-100.align-content-center.br-15
          p.mb-0 Ambas fuentes son complementarias. Mientras las primarias permiten documentar directamente las actividades realizadas, las secundarias aportan antecedentes que contribuyen a interpretar y verificar la información obtenida. En todos los casos, es importante identificar su origen y mantener la relación con el espécimen correspondiente.
          
    .row.justify-content-center.mb-5
      .col-lg-10.mb-lg-0
        .row.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.d-none.d-lg-flex(src="@/assets/curso/tema1/img09.svg", style="max-width: 80px").mx-auto
          .col-lg
            p.mb-0 Esta articulación contribuye a mantener la trazabilidad de la información y facilita su consulta, verificación y sistematización. Muñoz García #[em et al.] (2017) destacan la importancia de establecer sistemas de identificación y formatos de registro que permitan relacionar los datos biológicos, geográficos y contextuales con cada muestra recolectada.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Criterios de gestión de información

    p.mb-2 La gestión de información de especímenes biológicos requiere establecer criterios que permitan determinar qué datos deben recopilarse, cómo deben clasificarse y de qué manera deben organizarse para facilitar su consulta, verificación y utilización. Este proceso debe considerar las características del grupo biológico, los objetivos de la actividad de recolección y la información necesaria para documentar el espécimen y su contexto de colecta.
    p.mb-4 Para ello, se deben considerar los siguientes criterios:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img10.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
        SlyderF(columnas="col-lg-6 col-xl-6 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img11.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Pertinencia
            p.mb-2.text-center Seleccionar información relacionada con el objetivo del estudio y las características del espécimen.
            p.mb-0.text-center #[strong Ejemplo:] registrar el tipo de tejido y el método de conservación cuando se realizan análisis genéticos.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img12.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Calidad
            p.mb-2.text-center Comprobar que los datos estén completos, organizados y correctamente registrados.
            p.mb-0.text-center #[strong Ejemplo:] verificar que los campos obligatorios del formato de colecta se encuentren diligenciados.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img13.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Confiabilidad
            p.mb-2.text-center Confirmar que la información tenga una procedencia identificable y pueda verificarse mediante registros de respaldo.
            p.mb-0.text-center #[strong Ejemplo:] identificar al responsable de la recolección y consultar la libreta de campo.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img14.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Clasificación
            p.mb-2.text-center Agrupar los datos de acuerdo con su naturaleza para facilitar su interpretación.
            p.mb-0.text-center #[strong Ejemplo:] organizar la información en categorías taxonómicas, geográficas, temporales y biológicas.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img15.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Consistencia
            p.mb-2.text-center Verificar que los datos coincidan en los diferentes documentos y sistemas utilizados.
            p.mb-0.text-center #[strong Ejemplo:] comprobar que el código de una muestra sea el mismo en su etiqueta y en la base de datos.

          .tarjeta.bg-color-05.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img16.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Trazabilidad
            p.mb-2.text-center Mantener una relación verificable entre el espécimen y sus registros durante las diferentes etapas de manejo.
            p.mb-0.text-center #[strong Ejemplo:] utilizar un código único para vincular la muestra con sus datos y documentos asociados.




    .row.justify-content-center.mb-4
      .col-lg-10.mb-lg-0
        .cajon.bg-color-c1.px-5.py-4.h-100.align-content-center
          p.mb-0 González y Arenas-Castro (2017, p. 7) establecen como información básica de registro la fecha, localidad geográfica, coordenadas, número de campo, información taxonómica, tipo de tejido, método de conservación y datos del colector. Estos elementos constituyen una referencia para seleccionar la información que debe acompañar las muestras destinadas a análisis biológicos.


    separador
    
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Procedimientos de registro y documentación de especímenes

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img17.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Durante las actividades de recolección y manipulación de especímenes biológicos, es fundamental garantizar que la información obtenida se mantenga organizada, sea confiable y pueda consultarse en las diferentes etapas del proceso. Para ello, se requiere aplicar prácticas que faciliten el seguimiento del material recolectado, reduzcan los errores y aseguren la correspondencia entre cada muestra y sus datos asociados. Estas acciones contribuyen a fortalecer la calidad de los registros y respaldan el manejo técnico y científico de las colecciones biológicas.


  
    .row.mb-lg-4.mb-4.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img18.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-4.mb-lg-3 La recolección y el manejo de información comprenden las actividades mediante las cuales se obtienen, registran, organizan y conservan los datos asociados a los especímenes biológicos. Estos procedimientos permiten documentar las características del material recolectado, su procedencia, las condiciones de colecta y los métodos de preservación aplicados.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 La información debe recopilarse de manera organizada desde el inicio de la actividad de campo y mantenerse vinculada al espécimen durante las etapas posteriores de procesamiento, almacenamiento y consulta. Para ello, es necesario disponer de formatos de registro, establecer un sistema de identificación y definir los datos que deben documentarse según el grupo biológico y el objetivo del estudio.


    .row.mb-5.justify-content-center.align-items-center
      .col-lg-10
        p.mb-0 Muñoz García #[em et al.] (2017) destacan la importancia de diseñar previamente una hoja de registro y un sistema de identificación que permitan relacionar los datos biológicos, ambientales y geográficos con las muestras recolectadas. Por su parte, González y Arenas-Castro (2017) señalan que el código asignado debe mantenerse de manera uniforme en la etiqueta del espécimen, la libreta de campo, los catálogos de colección y las bases de datos.


    .row.justify-content-center.align-items-center.z-2.mb-4.mb-lg-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 1.
          span Secuencia general del procedimiento de registro de información
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img19.png", alt="La figura presenta una secuencia de seis etapas relacionadas con el registro y la documentación de especímenes biológicos. La información se organiza en recuadros numerados, conectados mediante flechas que indican el orden del procedimiento. Cada etapa incorpora textos explicativos e imágenes ilustrativas que facilitan la comprensión de las actividades desarrolladas, desde la preparación inicial hasta la revisión final de la información. En conjunto, la figura destaca la importancia de mantener registros organizados, completos y confiables que permitan relacionar cada espécimen con sus datos asociados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img20.png", alt="La figura presenta una secuencia de seis etapas relacionadas con el registro y la documentación de especímenes biológicos. La información se organiza en recuadros numerados, conectados mediante flechas que indican el orden del procedimiento. Cada etapa incorpora textos explicativos e imágenes ilustrativas que facilitan la comprensión de las actividades desarrolladas, desde la preparación inicial hasta la revisión final de la información. En conjunto, la figura destaca la importancia de mantener registros organizados, completos y confiables que permitan relacionar cada espécimen con sus datos asociados.")


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-03-degrade.mb-5.br-15
            .col-lg-auto.order-2.d-none.d-lg-flex.p-0
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img21.png", style="").mx-auto
            .col-lg.order-1.px-5.py-4
              h4 Ejemplo de aplicación
              p.mb-0 Durante una actividad de recolección de tejidos, el responsable prepara la libreta de campo y asigna un código a cada muestra. A continuación, registra la fecha, la localidad, las coordenadas, la identificación taxonómica, el tipo de tejido, el método de conservación y sus datos como colector. El mismo código se incorpora en la etiqueta del recipiente y en los registros que posteriormente se organizan en la base de datos.


        .row.align-items-center.mb-0
          .col-lg-auto.d-none.d-lg-block
            img.d-none.d-lg-flex(src="@/assets/curso/tema1/img22.svg", style="max-width: 80px").mx-auto
          .col-lg
            p.mb-0 Antes de finalizar el procedimiento, se verifica que la información de la etiqueta coincida con la libreta de campo y el registro digital. De esta manera, se mantiene la relación entre el material biológico y los datos que documentan su procedencia y manejo.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Documentación de especímenes


    .bloque-texto-g.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img23.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La documentación de especímenes biológicos es el conjunto de procedimientos mediante los cuales se registra, describe, organiza y conserva la información relacionada con los organismos, tejidos o muestras obtenidos durante las actividades de recolección. Su propósito es garantizar que cada espécimen cuente con información suficiente para reconocer su identidad, procedencia, características y condiciones de manejo, manteniendo su utilidad para estudios científicos y procesos de conservación.

    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img24.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Este procedimiento es fundamental en la gestión de colecciones biológicas, debido a que el valor científico de un espécimen no depende únicamente de su estado físico, sino también de la información que permite conocer dónde, cuándo, cómo y por quién fue recolectado. Por esta razón, los datos deben registrarse de manera clara, precisa y oportuna, evitando omisiones que puedan dificultar su identificación, interpretación o consulta posterior.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Información necesaria para documentar los especímenes

    p.mb-4 La documentación debe adaptarse al grupo biológico, al tipo de muestra y al objetivo del estudio. Sin embargo, existen categorías de información que permiten establecer registros organizados y verificables. 


    .bg-full-width.bg-fondo-01.p-lg-5.p-5.mb-5
      SlyderA(tipo="b").bg-color-white.p-2.p-lg-3.tarjeta
        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img25.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Identificación del espécimen
              p.mb-2 Permite diferenciar cada organismo o muestra mediante un código único.
              p.mb-0 #[strong Ejemplo:] asignar el código BIO-025 a una muestra de tejido vegetal y mantenerlo en sus registros asociados.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img26.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Información taxonómica
              p.mb-2 Registra la clasificación científica del organismo, según el nivel de identificación alcanzado.
              p.mb-0 #[strong Ejemplo:] documentar la familia, el género y la especie de un insecto recolectado.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img27.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Procedencia geográfica
              p.mb-2 Establece el lugar de origen mediante datos como departamento, municipio, localidad, coordenadas y altitud.
              p.mb-0 #[strong Ejemplo:] registrar la ubicación de una muestra obtenida en un bosque seco tropical.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img28.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Información temporal
              p.mb-2 Identifica la fecha y, cuando corresponda, la hora en la que se realizó la recolección.
              p.mb-0 #[strong Ejemplo:] registrar una muestra obtenida el 15 de noviembre de 2026 a las 8:30 a. m.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img29.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Características biológicas
              p.mb-2 Describe los atributos relevantes para reconocer el espécimen, según el grupo biológico.
              p.mb-0 #[strong Ejemplo:] registrar la longitud, coloración y estado de desarrollo de un anfibio.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img30.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Condiciones de recolección
              p.mb-2 Documenta el procedimiento utilizado, el responsable y las circunstancias de obtención del material.
              p.mb-0 #[strong Ejemplo:] indicar el método de colecta y las observaciones realizadas durante el muestreo.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img31.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Preservación y conservación
              p.mb-2 Identifica las condiciones y los materiales utilizados para mantener las características del espécimen.
              p.mb-0 #[strong Ejemplo:] registrar el preservante empleado, su concentración y la temperatura de almacenamiento, cuando corresponda.

        .tarjeta.p-lg-4.p-3.h-100.mb-0
          .row.align-items-center.justify-content-center.mb-0
            .col-lg-5.col-md-10.mb-0.mb-lg-0.order-2.order-lg-2
              figure
                img(src="@/assets/curso/tema1/img32.png", data-aos="zoom-in", alt="").mx-auto
            .col-lg-7.order-1.order-lg-1.mb-4.mb-lg-0
              h4.mb-2 Documentación complementaria
              p.mb-2 Incorpora evidencias que respaldan o amplían la información escrita.
              p.mb-0 #[strong Ejemplo:] asociar fotografías de las estructuras externas de un organismo con su código de identificación.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Aspectos fundamentales para una documentación adecuada

    p.mb-5 La documentación de especímenes biológicos requiere aplicar criterios que garanticen la calidad, organización y confiabilidad de los registros. La siguiente figura presenta seis aspectos fundamentales que contribuyen a conservar la información, facilitar su seguimiento y mantener su correspondencia con el material recolectado.


    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 2.
          span Aspectos de una documentación adecuada
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img33.svg", alt="La figura esta compuesta por varios recuadros organizados de forma visual, acompañados de imágenes y textos breves. Presenta, de manera secuencial y ordenada, orientaciones generales para fortalecer el manejo de la información asociada a especímenes biológicos. En conjunto, muestra acciones que favorecen la claridad, la organización, la verificación y la conservación de los registros, con el fin de apoyar procesos técnicos confiables durante su gestión y seguimiento.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img34.svg", alt="La figura esta compuesta por varios recuadros organizados de forma visual, acompañados de imágenes y textos breves. Presenta, de manera secuencial y ordenada, orientaciones generales para fortalecer el manejo de la información asociada a especímenes biológicos. En conjunto, muestra acciones que favorecen la claridad, la organización, la verificación y la conservación de los registros, con el fin de apoyar procesos técnicos confiables durante su gestión y seguimiento.")

    separador
    
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Herramientas, bases de datos y estándares de información biológica
    
    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img35.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10(data-aos="fade-right")
        p.banner-text La información obtenida durante la recolección y documentación de especímenes biológicos requiere recursos que faciliten su organización, almacenamiento y consulta. En este proceso, es fundamental contar con mecanismos que permitan mantener los registros actualizados, reducir errores y garantizar la correspondencia entre cada muestra y sus datos asociados. La incorporación de recursos tecnológicos y criterios técnicos comunes favorece el manejo de grandes volúmenes de información, fortalece la trazabilidad y facilita su utilización en investigaciones científicas y procesos de conservación de la biodiversidad.
    

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Herramientas ofimáticas para la gestión de información biológica


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img36.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 Son aplicaciones informáticas que permiten elaborar documentos, organizar registros, procesar datos y presentar información de manera estructurada. En el manejo de especímenes biológicos, estas herramientas facilitan la sistematización de los datos obtenidos durante las actividades de campo y su posterior utilización en informes, inventarios y colecciones científicas.

    .row.mb-lg-4.mb-3.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-2.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/img37.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-1.mb-0.mb-lg-0
        AcordionA(tipo="b" clase-tarjeta="tarjeta bg-color-03" data-aos="zoom-in").mb-0
          .tarjeta(titulo="Procesadores de texto")
            p.mb-3 Permiten elaborar, modificar y organizar documentos relacionados con las actividades de recolección y documentación.
            p.mb-0 #[strong Ejemplo:] redactar un informe técnico que incluya las características de los especímenes, los procedimientos utilizados y las observaciones del muestreo.

          .tarjeta(titulo="Hojas de cálculo")
            p.mb-3 Facilitan el registro, la clasificación, el procesamiento y la consulta de información organizada en filas y columnas.
            p.mb-0 #[strong Ejemplo:] utilizar Excel para registrar códigos de identificación, nombres científicos, fechas y localidades de recolección.

          .tarjeta(titulo="Programas de presentaciones")
            p.mb-3 Permiten comunicar resultados mediante diapositivas que integran textos, imágenes, tablas y gráficos.
            p.mb-0 #[strong Ejemplo:] presentar los resultados de un inventario biológico mediante gráficos de distribución de especies y fotografías.

          .tarjeta(titulo="Herramientas de diagramación")
            p.mb-3 Facilitan la representación gráfica de procesos y relaciones entre actividades.
            p.mb-0 #[strong Ejemplo:] elaborar un diagrama de flujo que muestre las etapas de registro, identificación, conservación y seguimiento de una muestra.

    p.mb-5 Su aplicación contribuye a mejorar la organización de la información, facilitar su actualización y reducir los errores asociados a la transcripción manual de registros.

    
    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Técnicas de procesamiento mediante hojas de cálculo

    p.mb-5 Las hojas de cálculo constituyen uno de los recursos más utilizados para organizar y procesar información de inventarios biológicos. Su aplicación permite realizar actividades como:

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1.d-none.d-lg-block
        figure
          img(src="@/assets/curso/tema1/img38.png", data-aos="zoom-in", alt="")
      .col-lg-7.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
        LineaTiempoD.color-primario
          .row(numero="1" titulo="Consolidar datos")
            .col-12
              p.mb-2 Reunir en un solo archivo los registros obtenidos en campo (etiquetas, fotografías y observaciones).
              p.mb-1 #[strong Datos de la etiqueta ilustrativa:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Cód.:] ES-001.
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Grupo:] Anfibio.
                li.mb-0
                  i.lista-ul__vineta
                  span #[strong Fecha:] 12/03/2025.

          .row(numero="2" titulo="Organizar información")
            .col-12
              p.mb-2 Distribuir los datos en columnas definidas (código, taxonomía, ubicación, fecha y demás variables).
              p.mb-1 #[strong Encabezados de la tabla:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span Código.
                li.mb-0
                  i.lista-ul__vineta
                  span Grupo biológico.
                li.mb-0
                  i.lista-ul__vineta
                  span Especie.
                li.mb-0
                  i.lista-ul__vineta
                  span Localidad.
                li.mb-0
                  i.lista-ul__vineta
                  span Fecha.

          .row(numero="3" titulo="Clasificar registros")
            .col-12
              p.mb-2 Ordenar la información según criterios como grupo biológico, especie, localidad o tipo de muestra.
              p.mb-1 #[strong Opciones de clasificación:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span Grupo biológico.
                li.mb-0
                  i.lista-ul__vineta
                  span Especie.
                li.mb-0
                  i.lista-ul__vineta
                  span Localidad.
                li.mb-0
                  i.lista-ul__vineta
                  span Tipo de muestra.

          .row(numero="4" titulo="Filtrar datos")
            .col-12
              p.mb-2 Localizar registros específicos que cumplan condiciones determinadas (por ejemplo, una especie o un sitio).
              p.mb-2 #[strong Filtro:] especie: #[em Atelopus] sp.
              p.mb-2 #[strong Registro mostrado:]
              .bg-color-white.p-3.br-10
                .row.g-2
                  .col-sm-4
                    p.mb-0 #[strong Código:] ES-015
                  .col-sm-4
                    p.mb-0 #[strong Especie:] #[em Atelopus] sp.
                  .col-sm-4
                    p.mb-0 #[strong Localidad:] vereda El Roble

          .row(numero="5" titulo="Realizar cálculos")
            .col-12
              p.mb-2 Aplicar fórmulas para obtener cantidades, promedios y otros resultados.
              p.mb-2 #[strong Fórmula:] =PROMEDIO(E2:E6)
              p.mb-1 #[strong Resultados:]
              ul.lista-ul.mb-0
                li.mb-0
                  i.lista-ul__vineta
                  span N.º de registros: 5.
                li.mb-0
                  i.lista-ul__vineta
                  span Promedio de altura (m): 1.450,2.

          .row(numero="6" titulo="Resumir información")
            .col-12
              p.mb-2 Utilizar tablas dinámicas para agrupar y sintetizar los registros.
              p.mb-2 #[strong Resumen por grupo biológico:]
              .bg-color-white.p-3.br-10
                .row.g-2.align-items-center
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Anfibio:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Reptil:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Ave:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Mamífero:] 1
                  .col-6.col-md-4
                    .bg-color-02.p-2.br-10.text-center
                      p.mb-0 #[strong Planta:] 1
                  .col-6.col-md-4
                    .bg-color-03.p-2.br-10.text-center
                      p.mb-0 #[strong Total: 5]

          .row(numero="7" titulo="Representar resultados")
            .col-12
              p.mb-2 Elaborar gráficos que faciliten la interpretación de la información recopilada.
              p.mb-1 #[strong Gráficos ilustrativos:]
              ul.lista-ul.mb-3
                li.mb-0
                  i.lista-ul__vineta
                  span Registros por grupo biológico: anfibio, reptil, ave, mamífero y planta.
                li.mb-0
                  i.lista-ul__vineta
                  span Tipos de muestra: fotografía (40 %), muestra (20 %), observación (20 %) y huellas (20 %).

              p.text-bold.mb-2 Información complementaria de la hoja de cálculo central
              p.mb-1 #[strong Encabezados:] código, grupo biológico, especie, localidad, fecha, coordenadas, colector y observaciones.
              p.mb-1 #[strong Grupos biológicos registrados:] anfibio, reptil, ave, mamífero y planta.
              p.mb-0 #[strong Total de registros:] 5.


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .container
          .row.align-items-center.bg-color-03-degrade.mb-0.br-15
            .col-lg-auto.order-2.d-none.d-lg-flex.p-0
              img.d-none.d-lg-flex(src="@/assets/curso/tema1/img21.png", style="").mx-auto
            .col-lg.order-1.px-5.py-4
              h4 Ejemplo de aplicación
              p.mb-0 Después de una jornada de recolección en un bosque seco tropical, el equipo técnico consolida los datos de los especímenes en una hoja de cálculo. Posteriormente, utiliza filtros para consultar los registros de una familia taxonómica y organiza la información por localidades, facilitando la elaboración del informe de muestreo. 

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Bases de datos

    .container
      .row.mb-lg-4.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-2.p-0
          figure
            img(src="@/assets/curso/tema1/img39.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-1.mb-0.mb-lg-0.bg-color-01.px-5.py-4
          p.mb-0 Las bases de datos de información biológica son sistemas organizados que permiten almacenar, actualizar, consultar y recuperar registros relacionados con los especímenes, las colecciones científicas y las actividades de investigación. Su utilización facilita la integración de información procedente de diferentes fuentes y contribuye a mantener la disponibilidad y confiabilidad de los datos. 

    p.mb-5 En las colecciones biológicas, estos sistemas permiten reunir información taxonómica, geográfica, temporal y documental, relacionándola mediante identificadores que facilitan la consulta y el seguimiento de cada espécimen. Entre las más importantes tenemos:

    
    .bg-full-width.bg-fondo-02.px-5.py-4.mb-5
      .row.justify-content-center.align-items-center.mb-0
        .col-lg-3.mb-4.mb-lg-0.col-md-8.order-1.order-lg-1
          figure
            img(src="@/assets/curso/tema1/img40.png", data-aos="zoom-in", alt="").w-md-75.mx-auto
        .col-lg-9.order-2.order-lg-2.col-md-12.mb-0.mb-lg-0
          SlyderF(columnas="col-lg-12 p-3").bg-color-white.br-15
            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos de colecciones biológicas
              p.mb-2 Almacenan información de los especímenes depositados en colecciones científicas, incluyendo su identificación, procedencia y características.
              p.mb-0 #[strong Ejemplo:] consultar el catálogo digital de una colección zoológica para localizar un ejemplar mediante su código.

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos digitales públicas
              p.mb-2 Facilitan el acceso y el intercambio de registros biológicos entre investigadores, instituciones y otros usuarios.
              p.mb-0 #[strong Ejemplo:] consultar los registros disponibles en el Sistema de Información sobre Biodiversidad de Colombia (SiB Colombia).

            .tarjeta.p-4.h-100.br-15
              h4.mb-2 Bases de datos vinculadas con Sistemas de Información Geográfica (SIG)
              p.mb-2 Integran información espacial y descriptiva para analizar la ubicación y distribución de organismos.
              p.mb-0 #[strong Ejemplo:] consultar registros georreferenciados de anfibios para visualizar su distribución en diferentes localidades.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Técnicas de manejo de bases de datos

    p.mb-5 Para garantizar una gestión adecuada de los registros biológicos, es necesario aplicar procedimientos que permitan conservar su organización y facilitar su consulta. 


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-12
        SlyderF(columnas="col-lg-6 col-xl-4 col-md-12 col-sm-12 p-3")
          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img42.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Ingreso de datos
            p.mb-0.text-center Incorporar la información obtenida de libretas, formatos de campo, etiquetas y otros documentos.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img43.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Clasificación y organización
            p.mb-0.text-center Agrupar los registros mediante campos relacionados con la identificación, procedencia y características de los especímenes.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img41.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Consulta y recuperación
            p.mb-0.text-center Localizar información utilizando criterios como código de identificación, especie o localidad.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img44.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Actualización de registros
            p.mb-0.text-center Incorporar nuevos datos o modificaciones verificadas, conservando la referencia de la información original.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img45.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Validación de información
            p.mb-0.text-center Comprobar que los datos sean completos, coherentes y correspondan al espécimen documentado.

          .tarjeta.bg-color-02.p-4.h-100.br-15
            img(src='@/assets/curso/tema1/img54.png', alt='', style="max-width: 90px;").mx-auto.mb-3
            h4.text-center.mb-2 Respaldo y conservación
            p.mb-0.text-center Mantener copias protegidas de los registros para reducir el riesgo de pérdida de información.


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Estándares de información biológica

    .bloque-texto-g.bloque-texto-g--inverso.bg-color-06.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/img46.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Los estándares de información biológica son conjuntos de términos, criterios y estructuras comunes que permiten registrar, describir, organizar e intercambiar datos sobre biodiversidad. Su aplicación facilita que la información generada por diferentes investigadores e instituciones pueda comprenderse, compararse y utilizarse de manera consistente.

    p.mb-5 Estos estándares son especialmente importantes cuando los registros de especímenes deben incorporarse a sistemas institucionales, repositorios científicos o plataformas destinadas a compartir información sobre biodiversidad.


    .row.mb-4.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 1.
          span Principales estándares utilizados
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Estándar
                th Descripción y ejemplo de aplicación
            tbody
              tr
                td Darwin Core (DwC)
                td
                  p.mb-1 Establece términos comunes para describir registros de biodiversidad.
                  p.mb-0 Ejemplo: utilizar campos estandarizados para identificar el nombre científico, la fecha de recolección y la localidad de un espécimen.
              tr
                td ABCD (Access to Biological Collection Data)
                td
                  p.mb-1 Facilita la estructuración y el intercambio de información relacionada con colecciones biológicas.
                  p.mb-0 Ejemplo: organizar datos curatoriales y de especímenes para compartirlos entre instituciones.
              tr
                td Dublin Core
                td
                  p.mb-1 Proporciona elementos para describir recursos de información mediante metadatos.
                  p.mb-0 Ejemplo: documentar el título, autor, fecha y descripción de un archivo científico.
              tr
                td GGBN (Global Genome Biodiversity Network)
                td
                  p.mb-1 Incluye estructuras de información relacionadas con muestras biológicas y recursos genómicos.
                  p.mb-0 Ejemplo: documentar muestras de tejido destinadas a estudios genéticos.
              tr
                td Audubon Core
                td
                  p.mb-1 Permite describir e intercambiar información asociada a recursos multimedia sobre biodiversidad.
                  p.mb-0 Ejemplo: registrar los metadatos de una fotografía utilizada para documentar un espécimen.
              tr
                td EML (Ecological Metadata Language)
                td
                  p.mb-1 Facilita la descripción de conjuntos de datos ecológicos y sus características.
                  p.mb-0 Ejemplo: documentar la metodología, cobertura temporal y responsables de un inventario de biodiversidad.




    separador
    
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Trazabilidad y retroalimentación de la información

    .bg-full-width.bg-fondo-00.px-5.py-4
      img(src="@/assets/curso/tema1/img47.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text Durante la gestión de especímenes biológicos, es fundamental garantizar que la información asociada a cada muestra se mantenga organizada, confiable y disponible durante las diferentes etapas de manejo. Para ello, se requiere aplicar procedimientos que permitan verificar la correspondencia entre los registros, identificar posibles inconsistencias y atender oportunamente las novedades que puedan presentarse. Estas acciones contribuyen a fortalecer la calidad de los datos, facilitar el seguimiento del material recolectado y respaldar su adecuada conservación y aprovechamiento científico. 


    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Trazabilidad de la información

    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-04
        .col-lg-5.col-md-12.mb-2.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/tema1/img48.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-04.p-lg-2.p-4
          p.mb-0 La trazabilidad de la información es la capacidad de identificar, relacionar y realizar el seguimiento de los datos asociados a un espécimen biológico durante las diferentes etapas de su manejo, desde la recolección hasta su recepción, preservación, almacenamiento o incorporación a una colección científica. Su finalidad es garantizar que cada muestra conserve información verificable sobre su procedencia, identificación, características y procedimientos aplicados.

    p.mb-2 Además, constituye un elemento fundamental para evitar confusiones entre muestras, pérdidas de información y errores de identificación. Para ello, es necesario utilizar códigos únicos, mantener registros consistentes y documentar los responsables, las condiciones y los movimientos del material biológico. 
    p.mb-4 La trazabilidad requiere integrar diferentes elementos que permitan reconocer el espécimen y consultar la información relacionada con las actividades desarrolladas durante su manejo.



    .row.justify-content-center.align-items-center.mb-5
      .col-lg-4.mb-4.mb-lg-0.col-md-8.order-1.order-lg-2
        figure
          img(src="@/assets/curso/tema1/img49.png", data-aos="zoom-in", alt="")
      .col-lg-8.order-2.order-lg-1.mb-0.mb-lg-0
        TabsA.color-acento-botones
          .tarjeta.color-acento-botones--borde.p-4(titulo="Identificación única").align-content-center
            p.mb-3 Permite diferenciar cada espécimen mediante un código que debe mantenerse en los registros asociados.
            p.mb-0 #[strong Ejemplo:] asignar el código ANF-025 a una muestra de tejido de anfibio.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Procedencia del espécimen").align-content-center
            p.mb-3 Documenta el lugar, la fecha y las condiciones en las que se obtuvo el material biológico.
            p.mb-0 #[strong Ejemplo:] registrar la localidad, coordenadas geográficas y fecha de recolección.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Correspondencia documental").align-content-center
            p.mb-3 Garantiza la relación entre los datos de la etiqueta, la libreta de campo, los formatos y la base de datos.
            p.mb-0 #[strong Ejemplo:] comprobar que el código ANF-025 aparezca correctamente en todos los soportes.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Responsables del manejo").align-content-center
            p.mb-3 Identifica a las personas que intervienen en la recolección, manipulación, identificación y recepción del espécimen.
            p.mb-0 #[strong Ejemplo:] registrar el nombre del colector y del responsable de recibir la muestra.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Condiciones de conservación").align-content-center
            p.mb-3 Permite consultar los procedimientos y las condiciones aplicadas para mantener la integridad del material.
            p.mb-0 #[strong Ejemplo:] documentar el preservante utilizado y la temperatura de almacenamiento, cuando corresponda.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Movimientos del espécimen").align-content-center
            p.mb-3 Registra los cambios de ubicación, las entregas y las recepciones durante su manejo.
            p.mb-0 #[strong Ejemplo:] documentar el traslado de una muestra desde el laboratorio hasta la colección biológica.

          .tarjeta.color-acento-botones--borde.p-4(titulo="Historial de modificaciones").align-content-center
            p.mb-3 Conserva los cambios efectuados en la información, sus motivos y los responsables.
            p.mb-0 #[strong Ejemplo:] registrar una actualización taxonómica sin eliminar la identificación anterior.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Procedimiento de retroalimentación


    .row.align-items-center.mb-5
      .col-lg-auto.d-none.d-lg-block
        img.d-none.d-lg-flex(src="@/assets/curso/tema1/img50.svg", style="max-width: 80px").mx-auto
      .col-lg
        p.mb-0 La atención de novedades debe desarrollarse mediante actividades organizadas que permitan revisar la información, verificar los cambios y conservar los antecedentes documentales. La siguiente figura presenta, las acciones necesarias para mantener la correspondencia entre el espécimen biológico y la información asociada a su manejo. Su propósito es facilitar la comprensión del seguimiento documental que permite conservar la identificación, el control y la continuidad del registro.


    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-12.col-xl-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5.text-bold Figura 3.
          span Proceso de retroalimentación
        img.d-none.d-lg-block(data-aos="fade-up", src="@/assets/curso/tema1/img51.png", alt="La figura presenta una secuencia de siete etapas que permiten garantizar la trazabilidad de los especímenes biológicos, desde su identificación inicial hasta la conservación de su historial documental. Mediante imágenes y explicaciones breves, muestra cómo mantener la correspondencia entre cada muestra y sus registros, documentar las actividades realizadas y verificar la información durante su manejo. En conjunto, destaca la importancia de un seguimiento continuo para prevenir errores, conservar la identidad del material recolectado y garantizar la confiabilidad de los datos asociados.")
        img.d-lg-none.d-block(data-aos="fade-up", src="@/assets/curso/tema1/img52.png", alt="La figura presenta una secuencia de siete etapas que permiten garantizar la trazabilidad de los especímenes biológicos, desde su identificación inicial hasta la conservación de su historial documental. Mediante imágenes y explicaciones breves, muestra cómo mantener la correspondencia entre cada muestra y sus registros, documentar las actividades realizadas y verificar la información durante su manejo. En conjunto, destaca la importancia de un seguimiento continuo para prevenir errores, conservar la identidad del material recolectado y garantizar la confiabilidad de los datos asociados.")

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Retroalimentación de la información de especímenes biológicos

    .row.mb-lg-5.mb-5.justify-content-center.align-items-center
      .col-lg-3.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1
        figure
          img(src="@/assets/curso/tema1/img53.png", data-aos="zoom-in").mx-auto
      .col-lg-9.order-2.order-lg-2.mb-0.mb-lg-0
        p.mb-3 La retroalimentación de la información es el proceso mediante el cual se identifican, comunican, revisan y atienden las novedades encontradas en los registros asociados a los especímenes biológicos. Su propósito es mantener la información actualizada, corregir inconsistencias verificadas y garantizar que los datos correspondan con las características, la identificación y las condiciones de manejo del material conservado.

        .container
          .row.align-items-center.bg-color-02-degrade.mb-0.p-4.br-15
            .col-lg-12
              p.mb-0 En las colecciones biológicas, este proceso permite mejorar continuamente la calidad de los registros, facilitar la comunicación entre los responsables y prevenir errores que puedan afectar la identificación, conservación o aprovechamiento científico de los especímenes.

    .container
      .titulo-con-imagen.mb-5(data-aos="fade-right")
        .titulo-con-imagen__fondo
          img.titulo-con-imagen__imagen(src="@/assets/curso/img-subtitulo.svg")
          h3.titulo-con-imagen__texto Situaciones que requieren retroalimentación

    p.mb-4 Durante las actividades de documentación, recepción y conservación pueden presentarse novedades que requieren revisión o actualización de la información. A continuación, se describen las situaciones más comunes: 

    .row.mb-3.justify-content-center.align-items-center
      .col-lg-12
        .titulo-sexto.color-acento-contenido.mb-3
          h5.text-bold.mb-2 Tabla 2.
          span Novedades en las actividades de documentación
        .tabla-a.tb-custom.mb-0
          table
            thead
              tr
                th Situación
                th Descripción
            tbody
              tr
                td Información incompleta
                td
                  p.mb-1 Se presenta cuando faltan datos necesarios para documentar un espécimen.
                  p.mb-0 Ejemplo: identificar una muestra sin fecha de recolección.
              tr
                td Errores de transcripción
                td
                  p.mb-1 Ocurren cuando se incorporan datos incorrectos en los registros físicos o digitales.
                  p.mb-0 Ejemplo: ingresar coordenadas diferentes a las consignadas en la libreta de campo.
              tr
                td Inconsistencias documentales
                td
                  p.mb-1 Corresponden a diferencias entre los datos de identificación registrados en distintos soportes.
                  p.mb-0 Ejemplo: encontrar códigos diferentes en la etiqueta y la base de datos.
              tr
                td Actualizaciones taxonómicas
                td
                  p.mb-1 Se presentan cuando una revisión especializada modifica o complementa la identificación científica.
                  p.mb-0 Ejemplo: registrar una nueva determinación del género o especie de un organismo.
              tr
                td Cambios en las condiciones de manejo
                td
                  p.mb-1 Requieren actualizar los datos relacionados con la conservación o ubicación de un espécimen.
                  p.mb-0 Ejemplo: documentar el traslado de una muestra a otro espacio de almacenamiento.
              tr
                td Información complementaria
                td
                  p.mb-1 Se incorpora cuando se obtienen nuevos datos que amplían la documentación existente.
                  p.mb-0 Ejemplo: agregar fotografías o resultados de una revisión morfológica.


</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    mostrarIndicadorTarjetaAudio: true,
    mostrarIndicador: true,
  }),
}
</script>

<style lang="sass"></style>
