<template>
  <div>
    <div class="abstract-wrapper">
      <div id="spotify">
        <div class="abstract-item" @click="showSpotify">
          <div class="title">
            <a class="">spotify实现</a>
          </div>
        </div>
        <v-md-preview v-if="is_spotify_show" :text="spotifyMark"></v-md-preview>
      </div>
      <div id="star-rotate">
        <div class="abstract-item" @click="showStar">
          <div class="title">
            <a class="">星星旋转实现</a>
          </div>
        </div>
        <v-md-preview v-if="is_star_show" :text="starMark"></v-md-preview>
      </div>
      <div id="rain">
        <div class="abstract-item" @click="showRain">
          <div class="title">
            <a class="">雨水实现</a>
          </div>
        </div>
        <v-md-preview v-if="is_rain_show" :text="rainMark"></v-md-preview>
      </div>
      <div id="rotate3dx">
        <div class="abstract-item" @click="showRotate3dx">
          <div class="title">
            <a class="">图片展示窗</a>
          </div>
        </div>
        <v-md-preview v-if="is_rotate3dx_show" :text="rotate3dxModule"></v-md-preview>
      </div>
      <div id="rotate3dy">
        <div class="abstract-item" @click="showRotate3dy">
          <div class="title">
            <a class="">图片转盘</a>
          </div>
        </div>
        <v-md-preview v-if="is_rotate3dy_show" :text="rotate3dyModule"></v-md-preview>
      </div>
    </div>
  </div>
</template>
<script>
import rotate3dx_module from "@/components/css-lab/rotate3dx_module.vue";

export default {
  name: 'markdownModule',
  computed: {
    rotate3dx_module() {
      return rotate3dx_module
    }
  },
  components: {},
  data() {
    return {
      rainMark: '',
      spotifyMark: '',
      starMark: '',
      rotate3dxModule:'',
      rotate3dyModule:'',
      is_rain_show: false,
      is_star_show: false,
      is_spotify_show: false,
      is_rotate3dx_show: false,
      is_rotate3dy_show: false,
    };
  },
  methods: {
    showRain() {
      this.is_rain_show = !this.is_rain_show;
    },
    showStar() {
      this.is_star_show = !this.is_star_show;
    },
    showSpotify() {
      this.is_spotify_show = !this.is_spotify_show;
    },
    showRotate3dx() {
      this.is_rotate3dx_show = !this.is_rotate3dx_show;
    },
    showRotate3dy() {
      this.is_rotate3dy_show = !this.is_rotate3dy_show;
    },
  },
  created() {
    // 使用 require 导入本地文件
    this.rainMark = require('!raw-loader!./markdown/rain_module.md')['default']
    this.starMark = require('!raw-loader!./markdown/star_module.md')['default']
    this.spotifyMark = require('!raw-loader!./markdown/spotify_module.md')['default']
    this.rotate3dxModule = require('!raw-loader!./markdown/rotate3dx_module.md')['default']
    this.rotate3dyModule = require('!raw-loader!./markdown/rotate3dy_module.md')['default']
  },
};
</script>
<style scoped>
.abstract-item {
  position: relative;
  margin: 0 auto 20px;
  padding: 16px 20px;
  width: 100%;
  overflow: hidden;
  border-radius: .25rem;
  box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
  transition: all .3s;
  background-color: #ffffff;
  cursor: pointer;
}

.abstract-item .title {
  position: relative;
  font-size: 1.28rem;
  line-height: 46px;
  display: inline-block;
}

.abstract-item .title a {
  color: #242424;
  text-decoration: none;
}

.abstract-item:hover {
  box-shadow: 0 2px 16px 0 rgba(0, 0, 0, 0.2)
}

.abstract-item .title:after {
  content: "";
  position: absolute;
  width: 100%;
  height: 2px;
  bottom: 0;
  left: 0;
  background-color: #d77494;
  visibility: hidden;
  transform: scaleX(0);
  transition: .3s ease-in-out;
}

.abstract-item .title:hover a {
  color: #d77494
}

.abstract-item .title:hover:after {
  visibility: visible;
  transform: scaleX(1)
}
</style>