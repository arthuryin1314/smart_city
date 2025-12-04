<template>
    <div class="bottom">
        <div class="groups">
            <div class="item" v-for="item in items" :key="item.name">
                <router-link :to="item.path">
                    <div class="icon">
                        <i :class="['iconfont', item.icon]"></i>
                    </div>
                </router-link>
                <div class="name">{{ item.name }}</div>
            </div>
            <div class="item">
                <el-popover placement="top" :width="350" trigger="hover" popper-style="background-color: #53697740;">
                    <template #reference>
                        <div class="icon">
                            <i class="iconfont icon-chizi"></i>
                        </div>
                    </template>
                    <template #default>
                        <div class="pop-container">
                            <div class="popitem" v-for="item in popitems" :key="item.name">
                                <router-link :to="item.path">
                                    <div class="icon">
                                        <i :class="['iconfont', item.icon]"></i>
                                    </div>
                                </router-link>
                                <div class="name">{{ item.name }}</div>
                            </div>
                        </div>
                    </template>
                </el-popover>
                <div class="name">测量</div>
            </div>
        </div>

    </div>
</template>

<script setup>
import '@/assets/font/iconfont.css'
const items = [
    {
        name: '地球自转',
        icon: 'icon-earth',
        path: '/rotate'
    },
    {
        name: '控制台',
        icon: 'icon-bijiben',
        path: '/console'
    },
    {
        name: '城市建筑',
        icon: 'icon-jianzhu_o',
        path: '/urbanArchitecture'
    },
    {
        name: '航线图',
        icon: 'icon-feiji',
        path: '/fly'
    },
    {
        name: '查询',
        icon: 'icon-fangdajing',
        path: '/search'
    },
    {
        name: '桥梁',
        icon: 'icon-qiaoliang',
        path: '/bridge'
    },
]
const popitems = [
    {
        name: "画线",
        icon: "icon-xian",
        path: "/measure/line"
    },
    {
        name: "画多边形",
        icon: "icon-duobianxing",
        path: "/measure/polygon"
    },
    {
        name: "画圆",
        icon: "icon-xingzhuang-tuoyuanxing",
        path: "/measure/circle"
    },
    {
        name: "画正方形",
        icon: "icon-checkbox",
        path: "/measure/square"
    }
]

</script>

<style scoped>
.bottom {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100vw;
    height: 80px;
    z-index: 999;
    background-image: url(@/assets/images/xzd-header.png);
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    transform: rotate(180deg);
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    user-select: none;
}

.groups {
    transform: rotate(180deg);
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    padding: 0 30px;
}

.pop-container {
    display: flex;
    flex-direction: row;
    gap: 15px;
    justify-content: center;
    align-items: center;
    padding: 8px;
}

.popitem {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    padding: 8px;
    border-radius: 6px;
    transition: background 0.3s ease;
    min-width: 60px;
}

.popitem:hover {
    background: rgba(0, 212, 255, 0.2);
}

.popitem .icon {
    margin-bottom: 4px;
    color: #00d4ff;
    filter: drop-shadow(0 0 6px rgba(0, 212, 255, 0.5));
}

.popitem .name {
    font-size: 12px;
    color: #e0f7ff;
    text-align: center;
    white-space: nowrap;
}

.groups>.item {
    display: flex;
    flex-direction: column;
    width: 85px;
    justify-content: center;
    align-items: center;
    font-size: 16px;
    cursor: pointer;
    transition: background 0.3s ease;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 20px;
    margin-top: 20px;
}

.groups>.item:hover {
    background: rgba(0, 212, 255, 0.15);
}

.groups>.item .icon {
    margin-bottom: 8px;
    color: #00d4ff;
    filter: drop-shadow(0 0 8px rgba(0, 212, 255, 0.6));
}

.iconfont {
    font-size: 32px;
}

.groups>.item .name {
    font-weight: 500;
    letter-spacing: 1px;
    color: #e0f7ff;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

a {
    color: white;
    text-decoration: none;
}
</style>