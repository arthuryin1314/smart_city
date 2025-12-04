<template>
    <div>

    </div>
</template>

<script setup>
import { useRoute,onBeforeRouteUpdate } from 'vue-router';
import { DrawLine,DrawPolygon,DrawRect,DrawCircle } from '@antv/l7-draw';
import { inject, onBeforeUnmount, onMounted } from 'vue';
const scene = inject('scene');
const route = useRoute();
let draw;
const initDraw = (type) => {
    if(draw){
        draw.destroy();
        draw = null;
    }
    switch(type){
        case "line":
            draw = new DrawLine(scene,{maxCount:1,autoActive:false,distanceOptions:{}});
            break;
        case "polygon":
            draw = new DrawPolygon(scene,{maxCount:1,autoActive:false,areaOptions:{}});
            break;
        case "square":
            draw = new DrawRect(scene,{maxCount:1,autoActive:false,areaOptions:{}});
            break;
        case "circle":
            draw = new DrawCircle(scene,{maxCount:1,autoActive:false,areaOptions:{}});
            break;
        default:
            break;
    }
    if(draw){
        draw.enable();
    }
};
onMounted(() => {
    scene.map.flyTo({
        center: [114.299999, 30.599999],
        zoom: 12,
        pitch: 0,
        bearing: 0
    });
    initDraw(route.params.type);
});
onBeforeUnmount(() => {
    if(draw){
        draw.destroy();
    }
});
onBeforeRouteUpdate(function(to){
    initDraw(to.params.type);
})
</script>

<style scoped>

</style>