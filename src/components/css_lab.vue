<template>
  <div class="css-lab">
    <a-card class="css-card" hoverable style="background: #131a1c">
      <rainModule></rainModule>
    </a-card>
    <a-card class="css-card" hoverable style="background: #131a1c">
      <starModule></starModule>
    </a-card>
  </div>
  <div class="css-lab">
    <a-card class="css-card" hoverable style="background-image: linear-gradient(to top, #9795f0 0%, #fbc8d4 100%);">
      <rotate3dxModule></rotate3dxModule>
    </a-card>
    <a-card class="css-card" hoverable style="background-image: linear-gradient(to top, #9795f0 0%, #fbc8d4 100%);">
      <rotate3dyModule></rotate3dyModule>
    </a-card>
  </div>
</template>
<script>
import rainModule from "@/components/css-lab/rain_module.vue";
import starModule from "@/components/css-lab/star_module.vue";
import rotate3dxModule from "@/components/css-lab/rotate3dx_module.vue";
import rotate3dyModule from "@/components/css-lab/rotate3dy_module.vue";

export default ({
  name: 'CssLab',
  components: {
    rainModule,
    starModule,
    rotate3dxModule,
    rotate3dyModule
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
  margin-bottom: 20px;
  height: 500px;
  cursor: pointer;
}
</style>