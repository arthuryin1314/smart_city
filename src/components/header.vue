<template>
    <div class="header">
        <div class="time">
            <div class="day">
                <span class="icon">📅</span>
                <span>{{day}}</span>
            </div>
            <div class="clock">
                <span class="icon">🕐</span>
                <span>{{clock}}</span>
            </div>
        </div>
        <div class="title">智慧城市--武汉</div>
    </div>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue'
const day = ref("")
const clock = ref("")

let id = setInterval(()=>{
    const date = new Date();
    day.value=formatDate(date.getFullYear())+'-'+formatDate(date.getMonth()+1)+'-'+formatDate(date.getDate());
    clock.value=formatDate(date.getHours())+':'+formatDate(date.getMinutes())+':'+formatDate(date.getSeconds());
},1000)

const formatDate = (y) => {
    if(y>=0&&y<10){
        return "0"+y;
    }else{
        return y;
    }
}

onBeforeUnmount(()=>{
    clearInterval(id)
})
</script>

<style scoped>
.header{
    position:fixed;
    top:0;
    left:0;
    color:white;
    z-index: 999;
    width:100vw;
    height:100px;
    background-image: url(@/assets/images/header.png);
    background-size: cover;
    background-repeat: no-repeat;
    background-position:center;
    user-select: none;

}
.title{
    position: absolute;
    width: 600px;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    font-size: 50px;
    font-weight: bold;
    text-align: center;
    letter-spacing: 8px;
    background: linear-gradient(135deg, #00d4ff 0%, #0099ff 50%, #00ffff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.8)) drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
    animation: titleGlow 3s ease-in-out infinite alternate;
}

@keyframes titleGlow {
    0% {
        filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.8)) drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5)) brightness(1);
    }
    100% {
        filter: drop-shadow(0 0 25px rgba(0, 255, 255, 1)) drop-shadow(0 2px 8px rgba(0, 153, 255, 0.6)) brightness(1.3);
    }
}
.time{
    position: absolute;
    left: 3%;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 8px;
    font-family: 'Arial', 'Microsoft YaHei', sans-serif;
    padding: 12px 20px;
}

.day, .clock {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 500;
    color: #fff;
    letter-spacing: 1px;
}

.day {
    padding-bottom: 6px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.clock {
    font-size: 18px;
    font-weight: 600;
    color: #64b5f6;
    text-shadow: 0 0 10px rgba(100, 181, 246, 0.5);
}

.icon {
    font-size: 18px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}
</style>