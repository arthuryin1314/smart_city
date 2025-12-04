<template>
    <div class="search">
        <el-button @click="handleSearch">查询</el-button>
    </div>
    <div class="tablecard">
        <el-table :data="tableData" style="width: 100% " height="200" >
            <el-table-column prop="id" label="id" />
            <el-table-column prop="event_num" label="事故编号" />
            <el-table-column prop="name" label="事故类型" />
            <el-table-column prop="level" label="事故等级" />
            <el-table-column prop="area" label="所在区域" />
            <el-table-column prop="time" label="事故时间" />
            <el-table-column prop="car_num" label="车牌号" />
            <el-table-column prop="phone" label="事故电话" />
        </el-table>
    </div>
</template>

<script setup>
import { inject, onMounted, onBeforeUnmount, ref } from 'vue';
import Request from '@/axios/request';
import { DrawEvent, DrawCircle, DrawRect, DrawPolygon } from '@antv/l7-draw';
import { pointsWithinPolygon } from '@turf/turf';
import { PointLayer } from '@antv/l7';
const scene = inject('scene');
let eventData;
let draw;
let eventLayer = null;
const tableData = ref([]);
const initLayer = async () => {
    try {
        eventData = await Request.getWuhanEvents();

    } catch (error) {
        console.error('Error initializing layer:', error);
    }

};
const handleSearch = () => {
    if (draw) {
        draw.destroy();
        draw = null;
    } else {
        draw = new DrawPolygon(scene, {
            maxCount: 1
        });
        draw.enable();
        draw.on(DrawEvent.Add, (e) => {
            if (eventLayer) {
                scene.removeLayer(eventLayer);
                eventLayer = null;
            }
            console.log(e);
            const result = pointsWithinPolygon(eventData, e);
            tableData.value = result.features.map((item) => {
                return {
                    ...item.properties,
                    coordinates: item.geometry.coordinates
                }
            });

            // console.log(result);
            eventLayer = new PointLayer({
                name: "武汉事件点"
            });
            eventLayer.source(result).shape('name', (n) => {
                switch (n) {
                    case "碰撞":
                        return "crash";
                    default:
                        return "circle";
                }
            }).size(20).animate(true);
            scene.addLayer(eventLayer);
            draw.destroy();
        })
    }
};
onMounted(() => {
    scene.map.flyTo({ center: [114.299999, 30.599999], zoom: 10 });
    scene.addImage('crash', "/src/assets/images/crash.jpg");
    initLayer();
});

onBeforeUnmount(() => {
    // 清理绘制工具
    if (draw) {
        draw.destroy();
        draw = null;
    }

    // 移除事件图层
    if (eventLayer) {
        scene.removeLayer(eventLayer);
        eventLayer = null;
    }

    // 清空表格数据
    tableData.value = [];
});
</script>

<style scoped>
.search {
    position: absolute;
    top: 50%;
    left: 20px;
    z-index: 1000;
}

.tablecard {
    position: absolute;
    bottom: 100px;
    left: 20px;
    right: 20px;
    z-index: 1000;
    background-color: rgba(255, 255, 255, 0.95);
    padding: 15px;
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    backdrop-filter: blur(10px);
}

:deep(.el-table) {
    background: transparent;
}

:deep(.el-table__inner-wrapper::before) {
    background-color: transparent;
}

:deep(.el-table tr) {
    background: transparent;
}

:deep(.el-table th.el-table__cell) {
    background: rgba(64, 158, 255, 0.1);
    color: #409EFF;
    font-weight: 600;
}

:deep(.el-table td.el-table__cell) {
    background: transparent;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

:deep(.el-table__body tr:hover > td) {
    background-color: rgba(64, 158, 255, 0.05) !important;
}

:deep(.el-table__empty-block) {
    background: transparent;
}
</style>