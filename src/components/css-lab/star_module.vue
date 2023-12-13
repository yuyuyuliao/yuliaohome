<template>
  <div class="container">
    <div class="loader">
    <span style="--i:1">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:2">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:3">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:4">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:5">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:6">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:7">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:8">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:9">
      <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
    </span>
      <span style="--i:10">
        <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
      </span>
      <span style="--i:11">
        <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
      </span>
      <span style="--i:12">
        <img class="star" src="@/assets/star.svg" alt="SVG Image" width="18" height="18" style="cursor: pointer;">
      </span>
    </div>
  </div>
</template>

<script>
export default ({
  name: 'starModule',
})
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #131a1c;
}

.loader {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 300px;
  height: 300px;
}

.loader span {
  position: absolute;
  transform-origin: 150px;
  transform: translateX(-150px) rotate(calc(var(--i) *30deg))
}
.loader span img {
  position: relative;
  color: #3cc2ff;
}
</style>