import { createApp } from 'vue'
import App from './App.vue'
import ECharts from 'vue-echarts'
import * as echarts from 'echarts'
import { use } from 'echarts/core'
import {
  CanvasRenderer
} from 'echarts/renderers'
import {
  BarChart,
  LineChart,
  PieChart,
  FunnelChart,
  GaugeChart
} from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
  GraphicComponent
} from 'echarts/components'

use([
  CanvasRenderer,
  BarChart,
  LineChart,
  PieChart,
  FunnelChart,
  GaugeChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  TitleComponent,
  GraphicComponent
])

const app = createApp(App)
app.component('VChart', ECharts)
// 全局提供 echarts 实例
app.config.globalProperties.$echarts = echarts
app.mount('#app')
