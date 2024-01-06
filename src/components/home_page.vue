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
  <transition name="fade">
    <div class="page-up" v-show="state.isVisible" v-cloak>
      <div class="back-to-ceiling"
           @click="backToTop"
           style="right: 1rem;
          bottom: 6rem;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 0.25rem;
          line-height: 2.5rem;"
      >
        <svg t="1574745035067" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="5404"
             class="icon">
          <path
              d="M526.60727968 10.90185116a27.675 27.675 0 0 0-29.21455937 0c-131.36607665 82.28402758-218.69155461 228.01873535-218.69155402 394.07834331a462.20625001 462.20625001 0 0 0 5.36959153 69.94390903c1.00431239 6.55289093-0.34802892 13.13561351-3.76865779 18.80351572-32.63518765 54.11355614-51.75690182 118.55860487-51.7569018 187.94566865a371.06718723 371.06718723 0 0 0 11.50484808 91.98906777c6.53300375 25.50556257 41.68394495 28.14064038 52.69160883 4.22606766 17.37162448-37.73630017 42.14135425-72.50938081 72.80769204-103.21549295 2.18761121 3.04276886 4.15646224 6.24463696 6.40373557 9.22774369a1871.4375 1871.4375 0 0 0 140.04691725 5.34970492 1866.36093723 1866.36093723 0 0 0 140.04691723-5.34970492c2.24727335-2.98310674 4.21612437-6.18497483 6.3937923-9.2178004 30.66633723 30.70611158 55.4360664 65.4791928 72.80769147 103.21549355 11.00766384 23.91457269 46.15860503 21.27949489 52.69160879-4.22606768a371.15156223 371.15156223 0 0 0 11.514792-91.99901164c0-69.36717486-19.13165746-133.82216804-51.75690182-187.92578088-3.42062944-5.66790279-4.76302748-12.26056868-3.76865837-18.80351632a462.20625001 462.20625001 0 0 0 5.36959269-69.943909c-0.00994388-166.08943902-87.32547796-311.81420293-218.6915546-394.09823051zM605.93803103 357.87693858a93.93749974 93.93749974 0 1 1-187.89594924 6.1e-7 93.93749974 93.93749974 0 0 1 187.89594924-6.1e-7z"
              p-id="5405"></path>
          <path
              d="M429.50777625 765.63860547C429.50777625 803.39355007 466.44236686 1000.39046097 512.00932183 1000.39046097c45.56695499 0 82.4922232-197.00623328 82.5015456-234.7518555 0-37.75494459-36.9345906-68.35043303-82.4922232-68.34111062-45.57627738-0.00932239-82.52019037 30.59548842-82.51086798 68.34111062z"
              p-id="5406"></path>
        </svg>
      </div>

    </div>
  </transition>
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
          if_home: true,
          isVisible: false
        }
    )

    function backToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }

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

    function handleScroll() {
      // 获取滚动的垂直距离
      const scrollY = window.scrollY || window.pageYOffset;

      // 判断是否滚动超过400像素，然后更新组件的显示状态
      state.isVisible = scrollY > 400;
    }

    return {
      to_bilibili,
      to_twitter,
      to_github,
      state,
      to_home,
      to_css,
      to_mkd,
      backToTop,
      handleScroll
    }
  },
  mounted() {
    // 在组件挂载后添加滚动事件监听
    window.addEventListener('scroll', this.handleScroll);
  },
  beforeUnmount() {
    // 在组件销毁前移除滚动事件监听，以防止内存泄漏
    window.removeEventListener('scroll', this.handleScroll);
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

.back-to-ceiling {
  background-color: #fff;
  box-shadow: 0 1px 6px 0 rgba(0, 0, 0, .2);
  position: fixed;
  display: inline-block;
  text-align: center;
  cursor: pointer;
}

.back-to-ceiling .icon {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  margin: auto;
  width: 26px;
  height: 26px;
  fill: #d77494;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.8s;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
}

a {
  text-decoration: none;
}
</style>