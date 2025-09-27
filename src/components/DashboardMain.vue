<template>
  <div class="dashboard-container">
    <!-- 顶部区域 -->
    <div class="header-section">
      <div class="logo-area">
        <div class="logo">🏢</div>
        <h1 class="title">企业运营全景洞察</h1>
      </div>
      <div class="time-area">
        <div class="current-time">{{ currentTime }}</div>
      </div>
      <div class="kpi-area">
        <div class="kpi-item">
          <div class="kpi-label">今日总营收</div>
          <div class="kpi-value">¥{{ formatCurrency(todayRevenue) }}</div>
          <div class="kpi-trend positive">↑ 5.2%</div>
        </div>
        <div class="kpi-item">
          <div class="kpi-label">当前在线用户</div>
          <div class="kpi-value">{{ formatNumber(onlineUsers) }}</div>
          <div class="kpi-trend positive">↑ 1.8%</div>
        </div>
        <div class="kpi-item">
          <div class="kpi-label">系统健康度</div>
          <div class="kpi-value">{{ systemHealth }}%</div>
          <div class="kpi-trend positive">正常</div>
        </div>
      </div>
    </div>

    <!-- 主体内容区域 -->
    <div class="main-content">
      <!-- 左列：核心业务指标 -->
      <div class="left-column">
        <div class="module-card">
          <div class="module-title">近7日销售额 & 订单量</div>
          <VChart class="chart" :option="salesChartOption" autoresize />
        </div>
        
        <div class="module-card">
          <div class="module-title">用户转化路径</div>
          <VChart class="chart" :option="funnelChartOption" autoresize />
        </div>
        
        <div class="module-card">
          <div class="module-title">Top 5畅销产品</div>
          <VChart class="chart" :option="productChartOption" autoresize />
        </div>
      </div>

      <!-- 中列：实时动态与趋势 -->
      <div class="center-column">
        <div class="module-card">
          <div class="module-title">实时交易动态</div>
          <div class="transaction-list">
            <div 
              v-for="transaction in realtimeTransactions" 
              :key="transaction.id"
              class="transaction-item"
            >
              <div class="transaction-time">{{ transaction.time }}</div>
              <div class="transaction-detail">
                用户{{ transaction.user }} 购买 {{ transaction.product }}
              </div>
              <div class="transaction-amount">¥{{ formatNumber(transaction.amount) }}</div>
            </div>
          </div>
        </div>
        
        <div class="module-card">
          <div class="module-title">用户流量来源</div>
          <VChart class="chart" :option="trafficSourceOption" autoresize />
        </div>
        
        <div class="module-card">
          <div class="module-title">24小时用户活跃度</div>
          <VChart class="chart" :option="userActivityOption" autoresize />
        </div>
      </div>

      <!-- 右列：地理分布与资源 -->
      <div class="right-column">
        <div class="module-card">
          <div class="module-title">全国业务分布</div>
          <VChart class="chart" :option="chinaMapOption" autoresize />
        </div>
        
        <div class="module-card">
          <div class="module-title">系统资源监控</div>
          <div class="system-monitors">
            <div class="monitor-item">
              <VChart class="gauge-chart" :option="cpuGaugeOption" autoresize />
              <div class="monitor-label">CPU使用率</div>
            </div>
            <div class="monitor-item">
              <VChart class="gauge-chart" :option="memoryGaugeOption" autoresize />
              <div class="monitor-label">内存使用率</div>
            </div>
          </div>
        </div>
        
        <div class="module-card">
          <div class="module-title">关键资源状态</div>
          <div class="resource-list">
            <div class="resource-item">
              <div class="resource-name">核心产品库存</div>
              <div class="resource-progress">
                <div class="progress-bar">
                  <div class="progress-fill" :style="{width: '75%'}"></div>
                </div>
                <span class="resource-value">75%</span>
              </div>
            </div>
            <div class="resource-item">
              <div class="resource-name">物流车队可用率</div>
              <div class="resource-progress">
                <div class="progress-bar">
                  <div class="progress-fill" :style="{width: '88%'}"></div>
                </div>
                <span class="resource-value">88%</span>
              </div>
            </div>
            <div class="resource-item">
              <div class="resource-name">客服在线人数</div>
              <div class="resource-progress">
                <div class="progress-bar">
                  <div class="progress-fill" :style="{width: '92%'}"></div>
                </div>
                <span class="resource-value">46/50</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部通知栏 -->
    <div class="footer-section">
      <div class="notification-scroll">
        <div class="notification-content">
          <span v-for="(notification, index) in notifications" :key="index" class="notification-item">
            {{ notification }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

// 响应式数据
const currentTime = ref('')
const todayRevenue = ref(1234567)
const onlineUsers = ref(89234)
const systemHealth = ref(99.8)

// 实时交易数据
const realtimeTransactions = ref([
  { id: 1, time: '14:32:15', user: 'U***123', product: 'iPhone 15', amount: 7999 },
  { id: 2, time: '14:32:08', user: 'U***456', product: 'MacBook Pro', amount: 15999 },
  { id: 3, time: '14:31:52', user: 'U***789', product: 'AirPods Pro', amount: 1899 },
  { id: 4, time: '14:31:35', user: 'U***321', product: 'iPad Air', amount: 4599 },
  { id: 5, time: '14:31:21', user: 'U***654', product: 'Apple Watch', amount: 2999 },
])

const notifications = ref([
  '🚨 服务器A负载过高，请及时处理',
  '🎉 恭喜！今日销售额突破100万',
  '📊 华东区域业务增长显著，同比增长25%',
  '⚠️ 北京仓库库存不足，请及时补货',
  '✅ 系统升级完成，所有服务正常运行',
])

// 修复后的图表配置
const salesChartOption = ref({
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  legend: {
    data: ['销售额', '订单量'],
    textStyle: { color: '#fff' },
    top: 10
  },
  grid: {
    left: '10%',
    right: '10%',
    top: '20%',
    bottom: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    axisLabel: { 
      color: '#fff',
      fontSize: 12
    },
    axisLine: { lineStyle: { color: '#444' } }
  },
  yAxis: [
    {
      type: 'value',
      name: '销售额(万)',
      nameTextStyle: { color: '#fff' },
      axisLabel: {
        formatter: '{value}万',
        color: '#fff',
        fontSize: 10
      },
      axisLine: { lineStyle: { color: '#444' } },
      splitLine: { 
        lineStyle: { 
          color: '#333',
          type: 'dashed'
        } 
      }
    },
    {
      type: 'value',
      name: '订单量',
      nameTextStyle: { color: '#fff' },
      axisLabel: {
        formatter: '{value}',
        color: '#fff',
        fontSize: 10
      },
      axisLine: { lineStyle: { color: '#444' } },
      splitLine: { show: false }
    }
  ],
  series: [
    {
      name: '销售额',
      type: 'bar',
      yAxisIndex: 0,
      data: [65, 75, 85, 90, 88, 92, 95],
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#00d4ff' },
          { offset: 1, color: '#0099cc' }
        ])
      },
      barWidth: '40%'
    },
    {
      name: '订单量',
      type: 'line',
      yAxisIndex: 1,
      data: [650, 750, 850, 900, 880, 920, 950],
      itemStyle: {
        color: '#ff6b35'
      },
      lineStyle: {
        width: 2
      },
      symbolSize: 6
    }
  ]
})

const funnelChartOption = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{b}: {c}%',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  series: [
    {
      name: '转化率',
      type: 'funnel',
      left: '15%',
      top: '10%',
      bottom: '10%',
      width: '70%',
      min: 0,
      max: 100,
      minSize: '0%',
      maxSize: '100%',
      sort: 'descending',
      gap: 3,
      label: {
        show: true,
        position: 'inside',
        color: '#fff',
        fontSize: 12,
        formatter: '{b}\n{c}%'
      },
      itemStyle: {
        borderColor: '#fff',
        borderWidth: 1
      },
      data: [
        { value: 100, name: '访问', itemStyle: { color: '#83bff6' } },
        { value: 80, name: '浏览', itemStyle: { color: '#5ca9fb' } },
        { value: 60, name: '加购', itemStyle: { color: '#3d94f6' } },
        { value: 40, name: '下单', itemStyle: { color: '#2d7ff9' } },
        { value: 35, name: '支付', itemStyle: { color: '#188df0' } }
      ]
    }
  ]
})

const productChartOption = ref({
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  grid: {
    left: '15%',
    right: '10%',
    top: '10%',
    bottom: '10%',
    containLabel: true
  },
  xAxis: {
    type: 'value',
    axisLabel: { 
      color: '#fff',
      fontSize: 10
    },
    axisLine: { lineStyle: { color: '#444' } },
    splitLine: { 
      lineStyle: { 
        color: '#333',
        type: 'dashed'
      } 
    }
  },
  yAxis: {
    type: 'category',
    data: ['产品E', '产品D', '产品C', '产品B', '产品A'],
    axisLabel: { 
      color: '#fff',
      fontSize: 12
    },
    axisLine: { lineStyle: { color: '#444' } }
  },
  series: [
    {
      name: '销售额',
      type: 'bar',
      data: [150, 180, 220, 280, 350],
      itemStyle: {
        color: (params: any) => {
          const colors = ['#83bff6', '#5ca9fb', '#3d94f6', '#2d7ff9', '#188df0']
          return colors[params.dataIndex] || '#00d4ff'
        }
      },
      label: {
        show: true,
        position: 'right',
        color: '#fff',
        fontSize: 10,
        formatter: '{c}万'
      }
    }
  ]
})

const trafficSourceOption = ref({
  tooltip: {
    trigger: 'item',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  legend: {
    orient: 'vertical',
    left: 'left',
    textStyle: { color: '#fff', fontSize: 10 }
  },
  series: [
    {
      name: '流量来源',
      type: 'pie',
      radius: '60%',
      center: ['60%', '50%'],
      data: [
        { value: 35, name: '搜索引擎', itemStyle: { color: '#83bff6' } },
        { value: 25, name: '社交媒体', itemStyle: { color: '#5ca9fb' } },
        { value: 20, name: '直接访问', itemStyle: { color: '#3d94f6' } },
        { value: 15, name: '广告投放', itemStyle: { color: '#2d7ff9' } },
        { value: 5, name: '其他', itemStyle: { color: '#188df0' } }
      ],
      label: {
        show: true,
        fontSize: 10,
        color: '#fff'
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowOffsetX: 0,
          shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }
  ]
})

const userActivityOption = ref({
  tooltip: {
    trigger: 'axis',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  grid: {
    left: '10%',
    right: '5%',
    top: '10%',
    bottom: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: ['0', '3', '6', '9', '12', '15', '18', '21'],
    axisLabel: { 
      color: '#fff',
      fontSize: 10,
      formatter: '{value}:00'
    },
    axisLine: { lineStyle: { color: '#444' } }
  },
  yAxis: {
    type: 'value',
    axisLabel: { 
      color: '#fff',
      fontSize: 10
    },
    axisLine: { lineStyle: { color: '#444' } },
    splitLine: { 
      lineStyle: { 
        color: '#333',
        type: 'dashed'
      } 
    }
  },
  series: [
    {
      name: '活跃用户数',
      type: 'line',
      smooth: true,
      lineStyle: {
        width: 3,
        color: '#00d4ff'
      },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          {
            offset: 0,
            color: 'rgba(0, 212, 255, 0.4)'
          },
          {
            offset: 1,
            color: 'rgba(0, 212, 255, 0.05)'
          }
        ])
      },
      data: [150, 180, 320, 400, 420, 380, 350, 300],
      symbolSize: 6,
      symbol: 'circle',
      itemStyle: { color: '#00d4ff' }
    }
  ]
})

const chinaMapOption = ref({
  tooltip: {
    trigger: 'item',
    formatter: '{b}<br/>{c} 万元',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    borderColor: '#00d4ff',
    textStyle: { color: '#fff' }
  },
  legend: {
    orient: 'vertical',
    left: 'left',
    textStyle: { color: '#fff', fontSize: 10 }
  },
  series: [
    {
      name: '销售分布',
      type: 'pie',
      radius: ['20%', '70%'],
      center: ['50%', '50%'],
      roseType: 'radius',
      itemStyle: {
        borderRadius: 5
      },
      label: {
        show: true,
        color: '#fff',
        fontSize: 10
      },
      emphasis: {
        label: {
          show: true
        }
      },
      data: [
        { value: 300, name: '华北地区', itemStyle: { color: '#83bff6' } },
        { value: 250, name: '华东地区', itemStyle: { color: '#5ca9fb' } },
        { value: 200, name: '华南地区', itemStyle: { color: '#3d94f6' } },
        { value: 180, name: '西南地区', itemStyle: { color: '#2d7ff9' } },
        { value: 150, name: '华中地区', itemStyle: { color: '#188df0' } },
        { value: 120, name: '东北地区', itemStyle: { color: '#1e5799' } },
        { value: 100, name: '西北地区', itemStyle: { color: '#2989d8' } }
      ]
    }
  ]
})

// 修复CPU仪表盘配置
const cpuGaugeOption = ref({
  series: [
    {
      name: 'CPU',
      type: 'gauge',
      min: 0,
      max: 100,
      splitNumber: 5,
      radius: '80%',
      center: ['50%', '60%'],
      startAngle: 200,
      endAngle: -20,
      itemStyle: {
        color: '#00d4ff'
      },
      progress: {
        show: true,
        width: 8
      },
      pointer: {
        show: false
      },
      axisLine: {
        lineStyle: {
          width: 8,
          color: [[1, 'rgba(255,255,255,0.2)']]
        }
      },
      axisTick: {
        distance: -12,
        length: 8,
        lineStyle: {
          color: '#fff',
          width: 1
        }
      },
      splitLine: {
        distance: -16,
        length: 12,
        lineStyle: {
          color: '#fff',
          width: 2
        }
      },
      axisLabel: {
        distance: -20,
        color: '#fff',
        fontSize: 10,
        formatter: function (value) {
          return value + '%'
        }
      },
      title: {
        show: false
      },
      detail: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        width: '60%',
        lineHeight: 40,
        height: 40,
        borderRadius: 8,
        offsetCenter: [0, '35%'],
        valueAnimation: true,
        formatter: function (value) {
          return '{value|' + value.toFixed(0) + '}{unit|%}'
        },
        rich: {
          value: {
            fontSize: 18,
            fontWeight: 'bold',
            color: '#00d4ff'
          },
          unit: {
            fontSize: 12,
            color: '#fff'
          }
        }
      },
      data: [
        {
          value: 72
        }
      ]
    }
  ]
})

// 修复内存仪表盘配置
const memoryGaugeOption = ref({
  series: [
    {
      name: '内存',
      type: 'gauge',
      min: 0,
      max: 100,
      splitNumber: 5,
      radius: '80%',
      center: ['50%', '60%'],
      startAngle: 200,
      endAngle: -20,
      itemStyle: {
        color: '#ff6b35'
      },
      progress: {
        show: true,
        width: 8
      },
      pointer: {
        show: false
      },
      axisLine: {
        lineStyle: {
          width: 8,
          color: [[1, 'rgba(255,255,255,0.2)']]
        }
      },
      axisTick: {
        distance: -12,
        length: 8,
        lineStyle: {
          color: '#fff',
          width: 1
        }
      },
      splitLine: {
        distance: -16,
        length: 12,
        lineStyle: {
          color: '#fff',
          width: 2
        }
      },
      axisLabel: {
        distance: -20,
        color: '#fff',
        fontSize: 10,
        formatter: function (value) {
          return value + '%'
        }
      },
      title: {
        show: false
      },
      detail: {
        backgroundColor: 'transparent',
        borderWidth: 0,
        width: '60%',
        lineHeight: 40,
        height: 40,
        borderRadius: 8,
        offsetCenter: [0, '35%'],
        valueAnimation: true,
        formatter: function (value) {
          return '{value|' + value.toFixed(0) + '}{unit|%}'
        },
        rich: {
          value: {
            fontSize: 18,
            fontWeight: 'bold',
            color: '#ff6b35'
          },
          unit: {
            fontSize: 12,
            color: '#fff'
          }
        }
      },
      data: [
        {
          value: 85
        }
      ]
    }
  ]
})

// 数据格式化方法
const formatNumber = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const formatCurrency = (num: number) => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toLocaleString()
}

const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
}

const updateTransactions = () => {
  const products = ['iPhone 15', 'MacBook Pro', 'AirPods Pro', 'iPad Air', 'Apple Watch', 'iMac', 'Mac Mini']
  const newTransaction = {
    id: Date.now(),
    time: new Date().toLocaleTimeString(),
    user: `U***${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    product: products[Math.floor(Math.random() * products.length)],
    amount: Math.floor(Math.random() * 20000) + 1000
  }
  realtimeTransactions.value.unshift(newTransaction)
  if (realtimeTransactions.value.length > 5) {
    realtimeTransactions.value.pop()
  }
}

// 生命周期管理
let timeInterval: number
let transactionInterval: number

onMounted(() => {
  updateTime()
  timeInterval = setInterval(updateTime, 1000)
  transactionInterval = setInterval(updateTransactions, 5000)
})

onUnmounted(() => {
  clearInterval(timeInterval)
  clearInterval(transactionInterval)
})
</script>

<style scoped>
.dashboard-container {
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #0a1a2e 0%, #16213e 100%);
  color: #fff;
  font-family: 'Microsoft YaHei', 'Arial', sans-serif;
  overflow: hidden;
}

.header-section {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  background: rgba(0, 0, 0, 0.4);
  border-bottom: 2px solid #00d4ff;
  box-shadow: 0 2px 10px rgba(0, 212, 255, 0.3);
  flex-shrink: 0;
}

.logo-area {
  display: flex;
  align-items: center;
  flex: 1;
}

.logo {
  font-size: 40px;
  margin-right: 15px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  background: linear-gradient(45deg, #00d4ff, #ffffff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.time-area {
  flex: 1;
  text-align: center;
}

.current-time {
  font-size: 18px;
  font-weight: bold;
  color: #00d4ff;
}

.kpi-area {
  display: flex;
  gap: 30px;
  flex: 1;
  justify-content: flex-end;
}

.kpi-item {
  text-align: center;
}

.kpi-label {
  font-size: 12px;
  color: #ccc;
  margin-bottom: 5px;
}

.kpi-value {
  font-size: 20px;
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: 3px;
}

.kpi-trend {
  font-size: 12px;
}

.kpi-trend.positive {
  color: #00ff88;
}

.main-content {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  padding: 12px;
  overflow: hidden;
  min-height: 0;
}

.left-column,
.center-column,
.right-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 0;
}

.module-card {
  background: rgba(0, 0, 0, 0.5);
  border-radius: 8px;
  padding: 12px;
  border: 1px solid rgba(0, 212, 255, 0.4);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  backdrop-filter: blur(5px);
}

.module-title {
  font-size: 14px;
  font-weight: bold;
  color: #00d4ff;
  margin-bottom: 8px;
  border-bottom: 1px solid rgba(0, 212, 255, 0.3);
  padding-bottom: 6px;
  flex-shrink: 0;
}

.chart {
  flex: 1;
  min-height: 0;
  width: 100%;
}

.transaction-list {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
  padding-right: 5px;
}

.transaction-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 12px;
}

.transaction-time {
  color: #999;
  font-size: 11px;
  width: 50px;
  flex-shrink: 0;
}

.transaction-detail {
  flex: 1;
  margin: 0 8px;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.transaction-amount {
  color: #00ff88;
  font-weight: bold;
  font-size: 11px;
  flex-shrink: 0;
}

.system-monitors {
  display: flex;
  justify-content: space-around;
  align-items: center;
  flex: 1;
  gap: 15px;
  padding: 10px 0;
}

.monitor-item {
  text-align: center;
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.gauge-chart {
  width: 100%;
  height: 120px;
  max-width: 140px;
  margin: 0 auto;
}

.monitor-label {
  margin-top: 8px;
  font-size: 12px;
  color: #ccc;
  font-weight: bold;
}

.resource-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.resource-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.resource-name {
  font-size: 12px;
  color: #ccc;
  flex-shrink: 0;
}

.resource-progress {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-bar {
  width: 80px;
  height: 6px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #00d4ff, #00ff88);
  transition: width 0.3s ease;
  border-radius: 3px;
}

.resource-value {
  font-size: 11px;
  color: #00d4ff;
  min-width: 35px;
  text-align: right;
}

.footer-section {
  height: 35px;
  background: rgba(0, 0, 0, 0.6);
  border-top: 1px solid rgba(0, 212, 255, 0.3);
  overflow: hidden;
  flex-shrink: 0;
}

.notification-scroll {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
}

.notification-content {
  white-space: nowrap;
  display: flex;
  align-items: center;
  animation: scroll 40s linear infinite;
}

.notification-item {
  margin-right: 60px;
  font-size: 12px;
  color: #fff;
  padding: 0 10px;
}

@keyframes scroll {
  0% {
    transform: translateX(100vw);
  }
  100% {
    transform: translateX(-100%);
  }
}

/* 滚动条样式 */
.transaction-list::-webkit-scrollbar {
  width: 3px;
}

.transaction-list::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.transaction-list::-webkit-scrollbar-thumb {
  background: #00d4ff;
  border-radius: 2px;
}

.transaction-list::-webkit-scrollbar-thumb:hover {
  background: #0099cc;
}

/* 响应式调整 */
@media (max-width: 1600px) {
  .main-content {
    gap: 8px;
    padding: 8px;
  }
  
  .module-card {
    padding: 8px;
  }
  
  .module-title {
    font-size: 13px;
  }
  
  .kpi-value {
    font-size: 18px;
  }
  
  .title {
    font-size: 20px;
  }
}

@media (max-width: 1200px) {
  .kpi-area {
    gap: 15px;
  }
  
  .header-section {
    padding: 0 15px;
  }
  
  .current-time {
    font-size: 16px;
  }
}

/* 动画效果增强 */
.module-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.module-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.2);
}

.kpi-item {
  transition: transform 0.2s ease;
}

.kpi-item:hover {
  transform: scale(1.05);
}

/* 图表容器优化 */
.chart {
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.02);
}

/* 进度条动画 */
.progress-fill {
  animation: progressLoad 2s ease-in-out;
}

@keyframes progressLoad {
  0% {
    width: 0%;
  }
  to {
    width: var(--target-width, 100%);
  }
}

/* 交易项动画 */
.transaction-item {
  transition: background-color 0.2s ease;
}

.transaction-item:hover {
  background-color: rgba(0, 212, 255, 0.1);
  border-radius: 4px;
}

/* 通知栏样式增强 */
.notification-item {
  display: inline-block;
  padding: 4px 12px;
  background: rgba(0, 212, 255, 0.1);
  border-radius: 15px;
  border: 1px solid rgba(0, 212, 255, 0.3);
  white-space: nowrap;
}

/* 仪表盘增强 */
.gauge-chart {
  filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.3));
}

/* 资源状态指示器 */
.resource-item::before {
  content: '';
  width: 8px;
  height: 8px;
  background: #00ff88;
  border-radius: 50%;
  margin-right: 8px;
  display: inline-block;
}

/* 标题发光效果 */
.title {
  text-shadow: 0 0 10px rgba(0, 212, 255, 0.5);
}

/* KPI数值发光效果 */
.kpi-value {
  text-shadow: 0 0 8px rgba(0, 212, 255, 0.6);
}
</style>

    
