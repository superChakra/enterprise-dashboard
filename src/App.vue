<template>
  <div class="dashboard">
    <DashboardMain />
  </div>
</template>

<script setup lang="ts">
import DashboardMain from './components/DashboardMain.vue';
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body {
  height: 100%;
  overflow: hidden;
}

#app {
  font-family: 'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  height: 100vh;
  background: linear-gradient(180deg, #0a1a2e 0%, #16213e 100%);
}

.dashboard {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
</style>
