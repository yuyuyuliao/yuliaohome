<template>
  <div class="back-ground">
    <div class="shell">
      <div class="content">
        <div class="item"></div>
        <div class="item"></div>
        <div class="item"></div>
      </div>
    </div>
  </div>
</template>
<script>
export default ({
  name: 'rotate3dModule',
  setup() {
    return {};
  }

})
</script>
<style scoped>
.back-ground {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  width: 100%;
  height: 450px;
  background: inherit;
}

.shell {
  position: relative;
  width: 60vw;
  height: 40vw;
  max-width: 380px;
  max-height: 250px;
  margin: 0;
  color: white;
  perspective: 1000px;
  transform-origin: center;
}

.content {
  display: flex;
  justify-content: center;
  align-items: center;
  position: absolute;
  width: 100%;
  height: 100%;
  transform-origin: center;
  transform-style: preserve-3d;
  transform: translateZ(-30vw) rotateY(0);
  animation: carousel 9s infinite cubic-bezier(0.77, 0, 0.175, 1) forwards;
}

.item {
  position: absolute;
  width: 60vw;
  height: 40vw;
  max-width: 400px;
  max-height: 300px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  background-size: cover;
  -webkit-box-reflect: below 25px -webkit-linear-gradient(transparent, transparent 50%, rgba(255, 255, 255, 0.2));
}

.item:nth-child(1) {
  background-image: url("@/assets/rotate1.jpg");
  transform: rotateY(0) translateZ(23vw);
}

.item:nth-child(2) {
  background-image: url("@/assets/rotate2.jpg");
  transform: rotateY(120deg) translateZ(23vw);
}

.item:nth-child(3) {
  background-image: url("@/assets/rotate3.jpg");
  transform: rotateY(240deg) translateZ(23vw);
}

@keyframes carousel {
  0%, 17.5% {
    transform: translateZ(-35vw) rotateY(0);
  }
  27.5%, 45% {
    transform: translateZ(-35vw) rotateY(-120deg);
  }
  55%, 72.5% {
    transform: translateZ(-35vw) rotateY(-240deg);
  }
  82.5%, 100% {
    transform: translateZ(-35vw) rotateY(-360deg);
  }
}

</style>