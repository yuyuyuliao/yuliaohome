import {createRouter, createWebHistory} from 'vue-router';

// 导入你的组件
import HomePage from './components/home_page.vue'
import CssLab from "@/components/css_lab.vue";
import markdownModule from "@/components/markdown_module.vue";
import YuliaoHome from "@/components/yuliao_home.vue";
// 使用Vue Router插件
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/homePage/YuliaoHome'
    },
    {
      path: '/homePage',
      component: HomePage,
      children: [
        {
          path:'YuliaoHome',
          component:YuliaoHome
        },
        {
          path: 'CssLab',
          component: CssLab
        },
        {
          path:'MarkDown',
          component:markdownModule
        }
      ]
    }
  ]
});
export default router;
