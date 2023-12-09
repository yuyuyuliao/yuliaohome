<script>

export default ({
  name: 'HomePage',
  setup() {
    function to_bilibili() {
      window.open("https://space.bilibili.com/29963100")
    }

    function to_twitter() {
      window.open("https://twitter.com/CHIERI_OGATA_")
    }

    return {
      to_bilibili,
      to_twitter
    }
  }
});
</script>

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
      <h1>
        魚料の小屋
      </h1>
      <p style="font-size: 1.3rem;">
        你喜欢百合吗 好巧 我也喜欢
      </p>
    </div>
  </div>
  <div class="main_blog">
    <div class="blog_list"></div>
    <div class="blog_info">
      <a-card hoverable style="width: 300px">
        <div class="person_info">
          <img
              alt="Icon"
              class="logo"
              src="../assets/logo_icon.jpg"
          />
          <h3 class="name">
            魚料
          </h3>
          <ul class="social-links">
            <li class="social-item">
              <img class="bilibili" @click="to_bilibili" src="@/assets/Bilibili.svg" alt="SVG Image" width="30"
                   height="30">
            </li>
            <li class="social-item">
              <img class="twitter" @click="to_twitter" src="@/assets/twitter.svg" alt="SVG Image" width="30"
                   height="30">
            </li>
          </ul>
        </div>
        <div>
        </div>
      </a-card>
    </div>
  </div>
</template>


<style scoped>
a {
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
  color: #f0f8ff;
  text-shadow: 0 0 5px #dd85ff, 0 0 5px rgba(181, 90, 255, 0.85);
  font-weight: 600;
  user-select: none;
  margin-top: 1px;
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
  max-width: 1300px;
  user-select: none;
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
}

.social-links li::marker {
  display: none; /* 隐藏默认的列表标记 */
}

.social-item {
  margin-left: 10px;
}
</style>