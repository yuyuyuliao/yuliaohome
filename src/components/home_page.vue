<template>
  <header class="navbar">
    <a href="/homePage" aria-current="page">
      <span class="site-name">
        魚料の小屋
      </span>
    </a>
  </header>
  <div class="top_bg">
    <div class="tog_glass">
      <h1>魚料の小屋</h1>
      <span style="font-size: 1.3rem;color: #f0f8ff; text-shadow: 0 0 5px #ffad77, 0 0 5px rgba(255, 208, 90, 0.85);">你喜欢百合吗 好巧 我也喜欢</span>
      <span
          style="font-size: 1rem; color: #f0f8ff; text-shadow: 0 0 5px #dd85ff, 0 0 5px rgba(181, 90, 255, 0.85);">
        --对紫色没有抵抗力
      </span>
    </div>
  </div>
  <div class="main_blog">
    <div class="blog_list">
      <router-view></router-view>
    </div>
    <div class="blog_info">
      <a-card hoverable style="width: 300px;" class="info_card">
        <div class="person_info">
          <img
              alt="Icon"
              class="logo"
              src="../assets/logo_icon.jpg"
          />
          <h3 class="name">
            魚料
          </h3>
          <div>
            <SpotifyModule></SpotifyModule>
          </div>
          <ul class="social-links">
            <li class="social-item">
              <img class="bilibili" @click="to_bilibili" src="@/assets/Bilibili.svg" alt="SVG Image" width="30"
                   height="30" style="cursor: pointer;">
            </li>
            <li class="social-item">
              <img class="twitter" @click="to_twitter" src="@/assets/twitter.svg" alt="SVG Image" width="30"
                   height="30" style="cursor: pointer;">
            </li>
            <li class="social-item">
              <img class="github" @click="to_github" src="@/assets/github.svg" alt="SVG Image" width="30"
                   height="30" style="cursor: pointer;">
            </li>
          </ul>
        </div>
        <a-divider style="color: #bec1ee ;border-top: 1px solid ;margin-top: 0;margin-bottom: 0;"/>
        <div style=" display: flex;margin-top: 10px">
          <img src="@/assets/category.svg" alt="SVG Image" width="35" height="35">
          <h3 style="margin-top: 10px;margin-bottom: 0;margin-left: 5px">
            分类
          </h3>
        </div>
        <div class="category">
          <ul class="category-list">
            <li class="category-item" @click="to_home">
              <span class="category-name">客厅</span>
            </li>
            <li class="category-item" @click="to_css">
              <span class="category-name">CSS实验室</span>
            </li>
            <li class="category-item" @click="to_mkd">
              <span class="category-name">书房</span>
            </li>
          </ul>
        </div>
        <a-divider style="color: #bec1ee ;border-top: 1px solid ;margin-top: 0;margin-bottom: 0;"/>
        <div style=" display: flex;margin-top: 10px">
          <img src="@/assets/tags-trio.svg" alt="SVG Image" width="35" height="35">
          <h3 style="margin-top: 10px;margin-bottom: 0;margin-left: 5px">
            Tags
          </h3>
        </div>
        <div v-if="state.if_home" class="tags" id="home_tags">
          <span class="tag" style="background-color: rgb(31,19,229);">音游</span>
          <span class="tag" style="background-color: rgb(90,208,103);">LOL</span>
          <span class="tag" style="background-color: rgb(90,208,103);">柑橘</span>
          <span class="tag" style="background-color: rgb(33,37,30);">LCK</span>
          <span class="tag" style="background-color: rgba(107,27,150,0.52);">arcaea</span>
          <span class="tag" style="background-color: rgb(255,0,0);">T1</span>
          <span class="tag" style="background-color: rgb(255,150,11);">百合</span>
          <span class="tag" style="background-color: rgba(81,65,154,0.92);">やがて君になる</span>
          <span class="tag" style="background-color: rgb(90,208,103);">citurs</span>
          <span class="tag" style="background-color: rgb(192,14,111);">アイドルマスター</span>
          <span class="tag" style="background-color: rgb(255,34,166);">cgss</span>
          <span class="tag" style="background-color: rgb(145,61,61);">mltd</span>
          <span class="tag" style="background-color: rgb(108,31,255);">shiny colors</span>
          <span class="tag" style="background-color: rgba(0,176,72,0.91);">週に一度クラスメイトを買う話</span>
          <span class="tag" style="background-color: rgba(69,183,255,0.58);">maimai</span>
          <span class="tag" style="background-color: rgb(55,116,185);">安達としまむら</span>
          <span class="tag" style="background-color: rgb(51,255,183);">rotaeno</span>
          <span class="tag" style="background-color: rgb(255,152,129);">游戏王</span>
          <span class="tag" style="background-color: rgb(102,151,253);">ocg</span>
        </div>
        <div v-if="state.if_css" class="tags" id="css_tags">
          <span class="tag" style="background-color: rgb(31,19,229);">按钮</span>
          <span class="tag" style="background-color: rgb(90,208,103);">雨水</span>
          <span class="tag" style="background-color: rgb(90,208,103);">星星</span>
        </div>
      </a-card>
    </div>
  </div>
</template>

<script>
import SpotifyModule from "@/components/css-lab/spotify_module.vue";
import {reactive} from "vue";
import router from "@/router";

export default ({
  components: {
    SpotifyModule,
  },
  name: 'HomePage',
  setup() {
    const state = reactive({
          if_css: false,
          if_home: true
        }
    )

    function to_bilibili() {
      window.open("https://space.bilibili.com/29963100")
    }

    function to_twitter() {
      window.open("https://twitter.com/CHIERI_OGATA_")
    }

    function to_github() {
      window.open("https://github.com/yuyuyuliao")
    }

    function to_home() {
      state.if_home = true
      state.if_css = false
      router.push({path: '/homePage'})
    }

    function to_css() {
      state.if_css = true
      state.if_home = false
      router.push({path: '/homePage/CssLab'})
    }

    function to_mkd() {
      state.if_css = true
      state.if_home = false
      router.push({path: '/homePage/MarkDown'})
    }

    return {
      to_bilibili,
      to_twitter,
      to_github,
      state,
      to_home,
      to_css,
      to_mkd
    }
  }
});
</script>
<style scoped>
span {
  text-decoration: none;
  user-select: none;
}

.top_bg {
  background: url('../assets/top_img.jpg') center center / cover no-repeat;
  height: 350px;
  padding: 10px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}


.site-name {
  font-size: 1.4rem;
  font-weight: 600;
  color: #d77494;
  position: relative;
}

.tog_glass {
  background-color: transparent;
  width: 100%;
  padding-top: 1%;
  -webkit-backdrop-filter: blur(4px);
  backdrop-filter: blur(4px);
  font-weight: 600;
  user-select: none;
  margin-top: 1px;
}

.tog_glass h1 {
  color: #f0f8ff;
  text-shadow: 0 0 5px #dd85ff, 0 0 5px rgba(181, 90, 255, 0.85);
}

.navbar {
  display: flex;
  padding: .7rem 1.5rem;
  line-height: 2.2rem;
}

header {
  display: block;
}

.main_blog {
  display: flex;
  align-items: flex-start;
  margin: 20px auto 0;
  padding: 0 20px;
  max-width: 1500px;
  user-select: none;
//justify-content: space-between;
}

.logo {
  width: 100px; /* 根据需要调整图标的大小 */
  height: 100px;
  border-radius: 100px;
  user-select: none;
}

.name {
  font-size: 1rem;
  text-align: center;
  font-weight: 500;
  line-height: 1.25;
}

.social-links {
  list-style: none; /* 移除默认的列表样式 */
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  padding: 10px;
  margin-bottom: 1px;
}

.social-links li::marker {
  display: none; /* 隐藏默认的列表标记 */
}

.social-item {
  margin-left: 10px;
}

.category {
  display: flex;
  margin-top: 10px;
}

.tags {
  display: flex;
  margin-top: 10px;
  flex-wrap: wrap;
}

.tag {
  vertical-align: middle;
  margin: 4px 4px 10px;
  padding: 4px 8px;
  display: inline-block;
  cursor: pointer;
  border-radius: .25rem;
  background: #fff;
  color: #fff;
  line-height: 13px;
  font-size: 13px;
  box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
  transition: all .5s;
}

.info_card {
  cursor: url(@/assets/cusr.png) 0 0, default;
  overflow: hidden;
  transition: all .3s;
  margin-left: 15px;
  flex: 0 0 300px;
  height: auto;
  box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
  border-radius: .25rem;
  box-sizing: border-box;
  padding: 0 15px;
}

.blog_info {
  position: sticky;
  top: 30px;
}

.person_info {
  text-align: center;
}

.category-list {
  list-style: none;
  padding-left: 0;
  width: 85%;
}

.category-item {
  margin-bottom: .4rem;
  padding: .4rem .8rem;
  transition: all .5s;
  border-radius: .25rem;
  box-shadow: 0 1px 8px 0 rgba(0, 0, 0, 0.1);
  width: 100%;
  cursor: pointer;
}

.category-item h1 {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.blog_list {
  width: 80%;
}

a {
  text-decoration: none;
}
</style>