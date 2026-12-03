<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5


    .bg-full-width.bg-fondo-00.px-5.py-4
      //- .px-lg-0.py-lg-5.px-0.py-0
      img(src="@/assets/curso/intro/img03.png", alt="")
    .row.justify-content-center.align-items-center.z-2.mb-4
      .col-lg-10(data-aos="fade-right")
        p.banner-text El componente formativo Consideraciones para la manipulación y verificación del estado de los especímenes recolectados aborda los procedimientos técnicos relacionados con la gestión de información, preservación, conservación e identificación de especímenes biológicos. Durante su desarrollo, el aprendiz reconocerá la importancia del registro, la documentación y la trazabilidad de las muestras, así como la aplicación de técnicas adecuadas según las características de cada grupo biológico y los objetivos del estudio. Asimismo, comprenderá los requerimientos de embalaje, almacenamiento y transporte, considerando la normativa aplicable y las condiciones ambientales necesarias para mantener la estabilidad del material. Finalmente, fortalecerá sus capacidades para verificar la integridad de los especímenes y sus datos asociados, monitorear las condiciones de preservación e identificar posibles alteraciones que permitan orientar acciones de mejora y contribuir a la conservación de su valor científico.


    .row.justify-content-center
      .col-lg-12.mb-5.bgs.p-4.brad
        figure
          img(src="@/assets/curso/sintesis.svg" alt="La figura presenta la estructura jerárquica del componente formativo Consideraciones para la manipulación y verificación del estado de los especímenes recolectados. Mediante un esquema de cuatro bloques principales, conectados con sus respectivos subtemas, se muestra el recorrido de aprendizaje orientado al manejo responsable del material biológico. En conjunto, destaca la importancia de integrar conocimientos y procedimientos técnicos que permitan garantizar la organización, conservación, trazabilidad y verificación de los especímenes, contribuyendo a mantener su integridad y valor científico.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({}),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
