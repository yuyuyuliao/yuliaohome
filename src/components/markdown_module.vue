<template>
  <div>
    <div class="abstract-wrapper">
      <div class="abstract-item">
        <div class="title">
          <a class="">PREMIUM PACK 2024（24PP）</a>
        </div>
      </div>
      <div class="abstract-item">
        <div class="title">
          <a class="">魅影梦魇（PHNI）1203</a>
        </div>
      </div>
    </div>
    <v-md-preview :text="markdownContent"></v-md-preview>
  </div>
</template>
<script>
export default {
  name: 'markdownModule',
  components: {},
  data() {
    return {
      markdownContent: '',
    };
  },
  created() {
    // 使用 require 导入本地文件
    this.markdownContent = require('!raw-loader!./markdown/tt_mk.md')['default']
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