<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .container
      .row.mb-lg-5.mb-4.justify-content-center.align-items-center.bg-color-01
        .col-lg-5.col-md-8.mb-4.mb-lg-0.order-1.order-lg-1.p-0
          figure
            img(src="@/assets/curso/intro/img01.png", data-aos="zoom-in").mx-auto
        .col-lg-7.order-2.order-lg-2.mb-0.mb-lg-0.bg-color-01.p-lg-2.p-4
          p.mb-0 El componente formativo Consideraciones para la manipulación y verificación del estado de los especímenes recolectados aborda los conocimientos y procedimientos necesarios para gestionar la información asociada a los especímenes biológicos, aplicar métodos de preservación y conservación, y verificar las condiciones que permiten mantener su integridad durante las actividades de recolección, identificación, almacenamiento y transporte.


    .row.mb-lg-3.mb-4.justify-content-center.align-items-center
      .col-lg-6.col-md-12.mb-4.mb-lg-0.order-1.order-lg-1.h-100
        p.mb-0 A lo largo del componente se desarrollan contenidos relacionados con la recolección, registro, organización y sistematización de datos; el uso de formatos y herramientas para gestionar la información; los métodos de preservación y conservación de especímenes; las técnicas de rotulado e identificación; y los requisitos para su movilización y transporte. Asimismo, se estudian las variables y los procedimientos de monitoreo que permiten evaluar la integridad de los especímenes y de sus datos asociados.

      .col-lg-6.order-2.order-lg-2.mb-0.mb-lg-0
        .container.h-100
          .row.align-items-center.bg-color-02-degrade.p-3.mb-0.br-15.h-100
            .col-lg-auto.d-none.d-lg-flex
              img.d-none.d-lg-flex(src="@/assets/curso/intro/img02.svg", style="max-width: 90px").mx-auto
            .col-lg
              p.mb-0 De esta manera, el componente proporciona elementos conceptuales y técnicos para desarrollar procedimientos organizados de gestión de información y manejo de especímenes biológicos, contribuyendo a la conservación de sus características y a la confiabilidad de los registros asociados.
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
