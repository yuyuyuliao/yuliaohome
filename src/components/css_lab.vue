<template>
  <div class="css-lab">
    <a-card class="css-card" hoverable style="background: #131a1c">
      <rainModule></rainModule>
    </a-card>


    <a-card class="css-card" hoverable style="background: #131a1c">
      <starModule></starModule>
    </a-card>


  </div>
</template>
<script>
import rainModule from "@/components/css-lab/rain_module.vue";
import starModule from "@/components/css-lab/star_module.vue";

export default ({
  name: 'CssLab',
  components: {
    rainModule,
    starModule
  },
})
</script>

<style scoped>
.css-lab {
  display: flex;
  justify-content: space-between;
}

.css-card {
  width: 49%;
  height: 500px;
  cursor: default;
}
</style>