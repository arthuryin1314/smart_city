<template>
    <div class="card">
        <div class="title">
            <slot name="title"></slot>
        </div>
        <div class="content">
            <slot name="content"></slot>
        </div>
    </div>
</template>

<script setup>

</script>

<style scoped>
.title{
    background-image: url(@/assets/images/chart-item.png);
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center;
    width: 350px;
    height: 35px;
    text-align: center;
    line-height: 35px;
    color:white;
    user-select: none;
    margin-bottom: 10px;
    z-index:999;
}
.content{
    width: 350px;
    min-height: 250px;
    border-radius: 10px;
    background-image: linear-gradient(180deg,#201b45ad,#1d1d5a8c);
    z-index:999;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 16px;
    font-weight: bold;
    user-select: none;
    position: relative;
    padding: 10px;
}
.content::before{
    content: "";
    position: absolute;
    display: block;
    background-image: url(@/assets/images/border.png);
    width: 350px;
    height: 60px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    bottom: -10px;
    right: -82px;
    pointer-events: none;
}
.content::after{
    content: "";
    position: absolute;
    display: block;
    background-image: url(@/assets/images/border.png);
    width: 350px;
    height: 60px;
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    top: -10px;
    left: -82px;
    pointer-events: none;
    transform: rotate(180deg);
}
</style>