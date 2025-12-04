<template>
    <div>

    </div>
</template>

<script setup>
import { PolygonLayer, LayerSwitch, LineLayer } from '@antv/l7';
import { inject, onUnmounted } from 'vue';
import Request from "@/axios/request.js";
const scene = inject('scene');
const buildingLayer = new PolygonLayer({
    name: "武汉建筑"
});
const roadsLayer = new LineLayer({
    name: "武汉道路"
});
const layerSwitch = new LayerSwitch({
    layer: [buildingLayer, roadsLayer],
    position: 'rightcenter'
});
const initLayer = async () => {
    try {
        // 先移除可能存在的旧控件，避免重复添加
        scene.removeControl(layerSwitch);

        scene.map.flyTo({
            center: [114.3055, 30.5931],
            zoom: 11,
            duration: 2000, // 动画持续2秒
            essential: true
        });
        const buildings = await Request.getWuhanBuildings();
        const roads = await Request.getWuhanRoads();


        buildingLayer
            .source(buildings)
            .shape('extrude') // 基础填充形状
            .size('Elevation', (h) => h) // 用 size 替代 extrude 实现高度拉伸
            .color('rgba(242,246,250,1.0)')
            .animate({
                enable: true,
            })
            .active({
                color: '#0ff',
                mix: 0.5,
            })
            .style({
                opacity: 0.9,
                // 建筑主体基础色
                baseColor: 'rgb(24, 28, 36)',
                // 窗户样式（关键：支持密度、颜色、亮灯比例）
                windowColor: [
                    'interpolate',
                    ['linear'],
                    ['get', 'Elevation'], // 根据建筑高度动态调整窗户颜色
                    0, 'rgb(40, 60, 89)',
                    50, 'rgb(30, 50, 79)',
                    100, 'rgb(20, 40, 69)'
                ],
                // 窗户亮灯效果（模拟夜间灯光）
                brightColor: [
                    'interpolate',
                    ['linear'],
                    ['get', 'Elevation'],
                    0, 'rgb(255, 200, 80)',
                    50, 'rgb(255, 176, 38)',
                    100, 'rgb(255, 150, 20)'
                ],
                brightRatio: 0.3, // 亮灯窗户比例（0-1）
                windowRatio: 0.2, // 窗户占立面比例（0-1）
                windowGap: 0.05,  // 窗户间距
                // 扫光动画（保留你的原有配置）
                sweep: {
                    enable: true,
                    sweepRadius: 2,
                    sweepColor: '#1990FF',
                    sweepSpeed: 0.5,
                    sweepCenter: [114.3055, 30.5931],
                },
            });

        scene.addLayer(buildingLayer);
        console.log("建筑已加载");
        roadsLayer
            .source(roads)
            .shape('line')
            // 按道路类型设置宽度（强化层级）
            .size('roadType', (type) => {
                const widthMap = {
                    motorway: 4, trunk: 3.5, primary: 3,
                    secondary: 2.5, tertiary: 2,
                    residential: 1.5, service: 1.2,
                    footway: 1, cycleway: 1, path: 0.8
                };
                return widthMap[type] || 1.5; // 默认宽度
            })
            // 应用颜色映射
            .color('type', (v) => {
                switch (v) {
                    case 'motorway':
                        return '#F9D371';
                    case 'motorway_link':
                        return '#3DB2FF';
                    case 'trunk':
                        return 'green';
                    case 'trunk_link':
                        return '#6E85B2';
                    case 'primary':
                        return '#F47340';
                    case 'primary_link':
                        return '#F6A9A9';
                    case 'secondary':
                        return '#EF2F88';
                    case 'secondary_link':
                        return '#5F7A61';
                    case 'tertiary':
                        return '#1ee3cf';
                    case 'tertiary_link':
                        return '#C2F784';
                    case 'pedestrian':
                        return '#FFF89A';
                    case 'residential':
                        return 'rgba(22, 119, 255, .5)';
                    case 'road':
                        return '#93FFD8';
                    case 'path':
                        return '#BAFFB4';
                    case 'unclassified':
                        return '#D3DEDC';
                    case 'service':
                        return '#AEFEFF';
                    case 'living_street':
                        return '#9B0000';
                    case 'track':
                        return '#F5F5F5';
                    case 'highway':
                        return 'red';
                    case 'rail':
                        return '#08ffc8';
                    default:
                        return '#FFE3E3';
                }
            })
            .style({
                opacity: 0.9, // 稍降低透明度，避免与建筑冲突
                lineJoin: 'round', // 拐角圆润
                lineCap: 'round'   // 端点圆润
            })
            .animate({
                interval: 1, // 间隔
                duration: 1, // 持续时间，延时
                trailLength: 2, // 流线长度
            });
        scene.addLayer(roadsLayer);
        console.log("道路已加载");
        scene.addControl(layerSwitch);
    }
    catch (err) {
        console.log('错误:', err);
    }
}

// 组件卸载时清理图层和控件
onUnmounted(() => {
    scene.removeControl(layerSwitch);
    scene.removeLayer(buildingLayer);
    scene.removeLayer(roadsLayer);
    console.log("图层和控件已清理");
});

initLayer();
</script>

<style scoped></style>
