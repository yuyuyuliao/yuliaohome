import {createRouter, createWebHistory} from 'vue-router';

// 导入你的组件
import HomePage from './components/homePage.vue'
// 使用Vue Router插件
const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/homePage'
    },
    {
      path: '/homePage',
      name: 'home',
      component: HomePage
    }
  ]
});

export default router;
