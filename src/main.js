import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './mock' // 👈 加上这一行

// 引入 echarts 核心
import * as echarts from 'echarts'
// 引入 vue-echarts 组件
import ECharts from 'vue-echarts'
const app = createApp(App)

// 全局挂载
app.config.globalProperties.$echarts = echarts
app.component('v-chart', ECharts) // 全局组件

app.use(router).mount('#app')
