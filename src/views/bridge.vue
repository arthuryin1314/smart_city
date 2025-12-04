<template>
  <div class="camera_btn">
    <el-button @click="saveCameraData">保存相机数据</el-button>
  </div>
</template>

<script setup>
import { inject, onMounted, onUnmounted, ref } from 'vue';
import Request from '@/axios/request';
import { LineLayer, Popup } from '@antv/l7';

const scene = inject('scene');
const mapContainer = ref(null);
let bridgeLayer = null;
let popupInstance = null; // 使用不同的变量名避免冲突

const initLayer = async () => {
    try {
        // 初始化弹窗（在图层之前）
        popupInstance = new Popup({
            offsets: [0, 0],
            closeButton: false,
            closeOnClick: true,
        });

        // 初始化桥梁图层
        bridgeLayer = new LineLayer({
            name: "武汉桥梁"
        });

        const bridgeData = await Request.getWuhanBridge();
        scene.map.setCenter([114.305, 30.593]); // 武汉中心坐标
        scene.map.setZoom(12);

        // 处理颜色映射 - 确保数组长度足够
        const colors = ["#ff4d4f", "#36cfc9", "#73d13d", "#597ef7"];

        bridgeLayer
            .source(bridgeData)
            .shape("arc3d")
            .size(10)
            .color("name", (name) => {
                // 手动映射颜色
                const bridgeNames = [
                    "长江大桥",
                    "鹦鹉洲长江大桥",
                    "杨泗港长江大桥",
                    "白沙洲长江大桥"
                ];
                const index = bridgeNames.indexOf(name);
                return index !== -1 ? colors[index] : "#bfbfbf";
            })
            .style({
                height: 10,
                opacity: 0.8
            });

        // 先添加图层到场景
        scene.addLayer(bridgeLayer);

        // 然后添加点击事件
        bridgeLayer.on('click', (e) => {
            if (e.feature && e.feature.properties) {
                const { name, info } = e.feature.properties;

                // 设置弹窗内容
                popupInstance.setHTML(`
                    <div style="padding: 10px; max-width: 300px;">
                        <h3 style="margin: 0 0 10px 0; color: #1890ff;">${name}</h3>
                        <p style="margin: 0; color: #666; max-height: 200px; overflow-y: auto;">
                            ${info}
                        </p>
                    </div>
                `);

                // 设置弹窗位置
                popupInstance.setLnglat(e.lngLat);

                // 添加到场景
                scene.addPopup(popupInstance);
            }
        });

    } catch (error) {
        console.error('Failed to initialize layer:', error);
    }
};
const saveCameraData=()=>{
    const map =scene.map;
    const data ={
        center: map.getCenter(),
        zoom: map.getZoom(),
        pitch: map.getPitch(),
        bearing: map.getBearing()
    };
    console.log(data);
    localStorage.setItem('cameraData',JSON.stringify(data));
}
// 使用 onMounted 确保组件挂载后执行
onMounted(() => {
    if (scene.map.loaded()) {
        initLayer();
        // 地图加载完成后恢复相机位置
        restoreCameraData();
    } else {
        scene.map.on('load', () => {
            initLayer();
            restoreCameraData();
        });
    }
});

// 恢复相机数据的函数
const restoreCameraData = () => {
    const cameraDataStr = localStorage.getItem('cameraData')||{
        bearing: -138.34685121107054,
        center: {lng: 114.27680901237795, lat: 30.54355466179932},
        pitch: 62.81099527465927,
        zoom: 14.10221243710667};
    if (cameraDataStr) {
        try {
            const cameraData = JSON.parse(cameraDataStr);
            scene.map.flyTo(cameraData);
        } catch (error) {
            console.error('Failed to restore camera data:', error);
        }
    }
};
// 清理资源
onUnmounted(() => {
    if (bridgeLayer) {
        scene.removeLayer(bridgeLayer);
        bridgeLayer = null;
    }

    if (popupInstance) {
        scene.removePopup(popupInstance);
        popupInstance = null;
    }
});
</script>

<style scoped>
.camera_btn{
    position: absolute;
    top: 50%;
    left: 20px;
    z-index: 1000;
}
</style>