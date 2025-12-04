<template>
    <div>

    </div>
</template>

<script setup>
import Request from '@/axios/request';
import { LineLayer, PointLayer, TextureBlend } from '@antv/l7';
import { inject, onUnmounted } from 'vue';
const scene = inject('scene');
const projection = scene.map.getProjection();
scene.map.setProjection('mercator');
const flyPathLayer = new LineLayer({
    name: "航线图"
});
const flyEndLayer = new PointLayer({
    name: "航班终点图"
});
const planeLayer = new LineLayer({
    name: "飞机图",
    blend: "normal"
})
scene.addImage('plane', '/src/assets/icons/fly.svg');
const initLayer = async () => {
    try {
        const flyPath = await Request.getFlyPath();
        const flyEnd = await Request.getFlyEnd();
        flyPathLayer.source(flyPath).color("yellow").shape("arc3d").size(2).style({
            lineType: 'dash',
            dashArray: [10, 10],
        });
        flyEndLayer.source(flyEnd).color("red").shape("circle").size(30).animate(true);
        planeLayer
            .source(flyPath)
            .color('#ff6b34')
            .texture('plane') 
            .shape('arc')
            .size(15)
            .animate({
                duration: 1,
                interval: 0.2,
                trailLength: 0.05,
            })
            .style({
                textureBlend: 'replace',
                lineTexture: true,
                iconStep: 10, // 调整图标间距
            });
        scene.addLayer(flyPathLayer);
        scene.addLayer(flyEndLayer);
        scene.addLayer(planeLayer);
    } catch (error) {
        console.error('Failed to initialize layer:', error);
    }

}
initLayer();

// 组件卸载时移除图层
onUnmounted(() => {
    scene.removeLayer(flyPathLayer);
    scene.removeLayer(flyEndLayer);
    scene.removeLayer(planeLayer);
    scene.map.setProjection(projection); // 恢复原来的投影
});
</script>

<style scoped></style>