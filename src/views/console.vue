<template>
    <div class="left">
        <card>
            <template #title>武汉各区出行人口统计</template>
            <template #content>
                <ColumnChart class="chart" v-bind="people_config" :data="people_data"></ColumnChart>
            </template>
        </card>
        <card>
            <template #title>武汉各区实时公交在线表</template>
            <template #content>
                <RoseChart class="chart" v-bind="bus_config" :data="bus_data"></RoseChart>
            </template>
        </card>
    </div>
    <div class="right">
        <card>
            <template #title>武汉三镇人口统计</template>
            <template #content>
                <PieChart class="chart" v-bind="city_config" :data="city_data"></PieChart>
            </template>
        </card>
        <card>
            <template #title>武汉三甲医院</template>
            <template #content>
                <div class="hospital-box">
                    <div class="hospital-item" v-for="item in hosipitals" :key="item.name">
                        <div class="hospital-img">
                            <img :src="item.src" />
                        </div>
                        <div class="hospital-title">{{ item.name }}</div>
                    </div>
                </div>
            </template>
        </card>
        <card>
            <template #title>武汉高校学生统计</template>
            <template #content>
                <div class="school-box">
                    <div class="school-item" v-for="item in schools" :key="item.name">
                        <div class="school-img">
                            <img :src="item.src" />
                        </div>
                        <div class="school-title">{{ item.name }}</div>
                    </div>
                </div>
            </template>
        </card>
    </div>
</template>

<script setup>
import card from "@/components/card.vue"
import { useLeftBottom } from "@/data/bus";
import { useRightTop } from "@/data/cityPeople";
import { useLeftTop } from "@/data/people";
import { ColumnChart, RoseChart, PieChart } from "@opd/g2plot-vue";
import { inject, onMounted } from 'vue';

const { people_config, people_data } = useLeftTop();
const { bus_data, bus_config } = useLeftBottom();
const { city_config, city_data } = useRightTop();

const map = inject('map');


onMounted(() => {
    // 当组件挂载时，将地图缩放到武汉中心
    if (map) {
        map.flyTo({
            center: [114.3055, 30.5931],
            zoom: 11,
            duration: 2000, // 动画持续2秒
            essential: true
        });
    }
});

const hosipitals = [
    {
        name: "医院30家",
        src: "/src/assets/icons/医院.png"
    },
    {
        name: "门诊部300个",
        src: "/src/assets/icons/门诊.png"
    },
    {
        name: "病床3000张",
        src: "/src/assets/icons/病床.png"
    }
];
const schools = [
    {
        name: "高校130家",
        src: "/src/assets/icons/学校.png"
    },
    {
        name: "在校大学生100万",
        src: "/src/assets/icons/学生.png"
    }
]
</script>

<style scoped>
.left {
    position: absolute;
    top: 100px;
    left: 30px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: column;
    gap: 30px;
    margin-top: 40px;
}

.chart {
    width: 350px;
    height: 235px;
}

.right {
    position: absolute;
    top: 100px;
    right: 30px;
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 40px;
    justify-content: space-between;
    align-items: center;
}

/* 小屏幕适配 (屏幕宽度小于1920px时应用) */
@media screen and (max-width: 1919px) {
    .left {
        left: 20px;
        gap: 20px;
        justify-content: flex-start;
        max-height: calc(100vh - 200px);
        overflow-y: auto;
    }

    .chart {
        width: min(350px, 22vw);
        max-width: 350px;
        height: auto;
        aspect-ratio: 350 / 235;
    }

    .right {
        right: 20px;
        gap: 15px;
        justify-content: flex-start;
        max-height: calc(100vh - 200px);
        overflow-y: auto;
    }
}

.box {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 20px;
}

.hospital-box,.school-box {
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    padding: 20px 10px;
}

.hospital-item,.school-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}

.hospital-img,.school-img {
    width: 60px;
    height: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.hospital-img img,.school-img img {
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.hospital-title,.school-title {
    font-size: 14px;
    color: #fff;
    text-align: center;
}
</style>