<template>
  <top></top>
  <div id="map"></div>
  <div class="direction">
    <el-button @click="handleDirection">导航</el-button>
  </div>
  <bottom></bottom>
  <router-view></router-view>
</template>

<script setup>
import top from './components/header.vue'
import bottom from './components/bottom.vue'
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Scene, Mapbox } from '@antv/l7';
import { onMounted } from 'vue';
import { useControl } from './hooks/useControl.js';
import MapboxDirections from '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions';
import '@mapbox/mapbox-gl-directions/dist/mapbox-gl-directions.css';
import { app } from './main';

let scene;
let map;
let directionFlag = true;
let direction = new MapboxDirections({
  accessToken: 'pk.eyJ1IjoidmRnbnR5dXIiLCJhIjoiY21pcmIydW16MDZueTNmczhscTNibHA4cyJ9.lmQoz2Bbuk64tcBQVH1WKw',
  unit: 'imperial',
});
const handleDirection = () => {
  if (directionFlag) {
    scene.map.addControl(direction, "bottom-left")
  } else {
    scene.map.removeControl(direction)
  }
  directionFlag=!directionFlag;
}


onMounted(() => {
  mapboxgl.accessToken = 'pk.eyJ1IjoidmRnbnR5dXIiLCJhIjoiY21pcmIydW16MDZueTNmczhscTNibHA4cyJ9.lmQoz2Bbuk64tcBQVH1WKw';
  const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/dark-v11', // 使用支持 globe 的样式
    center: [114.3, 30.5],
    zoom: 2,
    projection: "globe",
    attributionControl: false,
  });

  // 标记是否已经初始化,避免重复执行
  let isInitialized = false;

  map.on('style.load', () => {

    // 在样式加载完成后设置大气层
    map.setFog({
      range: [0.5, 10], // 雾的可见范围
      color: 'rgba(186, 200, 220, 0.5)', // 雾的颜色
      'high-color': 'rgba(30, 144, 255, 0.4)', // 高空雾的颜色
      'space-color': 'rgba(11, 11, 25, 0.6)' // 太空颜色（用于 globe 模式）
    });

    // 只在第一次初始化 Scene
    if (!isInitialized) {
      // 3. 在地图完全准备好后，初始化 L7 Scene
      // 将 Scene 的初始化移到这里可以避免一些潜在的时序问题
      scene = new Scene({
        id: 'map',
        map: new Mapbox({
          mapInstance: map
        }),
        logoVisible: false,
      });
      const changeFog =()=>{
        const map = scene.map;
        const center = map.getCenter();
        let lightness = Math.abs(center.lng)/360 * 100;
        map.setFog({
          color:`hsl(0, 0%, ${lightness}%)`,
          "high-color": `hsl(0, 0%, ${lightness*0.8}%)`,
        })
      }
      map.on("move", changeFog);
      app.provide('scene', scene);
      app.provide('map', map);
      useControl(scene);
      isInitialized = true;
    }
  });
});
</script>

<style scoped>
#map {
  width: 100%;
  height: 100vh;
  padding-top: 100px;
  padding-bottom: 80px;
  box-sizing: border-box;
}

.direction {
  position: absolute;
  bottom: 80px;
  right: 10px;
  z-index: 999;
}

:deep(.mapboxgl-ctrl-bottom-right){
  bottom:100px;
}
</style>