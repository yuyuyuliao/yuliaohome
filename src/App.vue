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
  width: 99%;
  position: absolute;
  background: url(@/assets/kv-slide-loading-bg.webp) repeat;
}
::-webkit-scrollbar {
    width: 5px;
    height: 5px;
}

::-webkit-scrollbar-thumb:vertical {
    height: 5px;
    background-color: rgba(255, 172, 182, 0.70)
}

::-webkit-scrollbar-thumb:horizontal {
    width: 1px;
    background-color: #937aff
}
</style>
