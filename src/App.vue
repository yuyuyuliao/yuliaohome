<template>
  <div id='building'>
    <router-view></router-view>
  </div>
</template>

<script>

export default {
  name: 'App',
  components: {}
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  background: url(@/assets/kv-slide-loading-bg.webp) repeat;
  min-height: 1080px;
  cursor: url(@/assets/cusr.png) 0 0,default;
}

#building {
  width: 100%;
  position: absolute;
  background: url(@/assets/kv-slide-loading-bg.webp) repeat;
}
</style>
