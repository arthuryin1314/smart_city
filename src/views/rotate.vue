<template>

</template>

<script setup>
import {inject, onBeforeUnmount} from 'vue'

const scene = inject('scene')

const rotate =()=>{
    let center = scene.map.getCenter();
    center.lng+=10;
    scene.map.easeTo({center, duration: 5000,zoom:2,bearing:0,pitch:0,easing:(n) => n});
}
scene.map.on("moveend",rotate);
rotate();

onBeforeUnmount(()=>{
    scene.map.off("moveend",rotate);
    scene.map.stop();
})
</script>

<style scoped>

</style>