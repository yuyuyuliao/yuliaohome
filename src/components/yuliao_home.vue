<template>
  <div>
    <v-md-preview :text="yuliaoInfo"></v-md-preview>
  </div>
</template>

<script>
export default {
  name: 'yuliaoHome',
  components: {},
  data() {
    return {
      yuliaoInfo: '',
    };
  },
  created() {
    // 使用 require 导入本地文件
    this.yuliaoInfo = require('!raw-loader!./markdown/yuliao_info.md')['default']
  }
}

</script>

<style scoped>

</style>