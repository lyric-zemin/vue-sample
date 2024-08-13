<script setup lang="ts">
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const scrollTrigger: ScrollTrigger.Vars = {
  // 触发动画的元素
  trigger: '.WContainer',
  // 默认 top top
  // start: 'top 20%',
  // 关联滚动条 用以控制动画进度
  scrub: true,
  // 固定触发容器 默认使用 fixed
  pin: true,
  // 控制动画何时结束 ??
  end: '+=1000',
  // 标记动画起始 结束位置
  markers: true,
  // 动画分段
  snap: [0, 0.1, 0.5, 0.8, 1],
}

onMounted(() => {
  const timeline = gsap.timeline({ scrollTrigger })

  timeline.add([
    gsap.to('.wrap', { x: 1200 }),
    gsap.to('.box', { y: index => index * 150 }),
  ])

  // timeline.to('.wrap', { x: 300 })
  // timeline.to('.box', { y: index => index * 150 })
})
</script>

<template>
  <div h-100vh />
  <div class="WContainer" h-100vh w-full overflow-hidden bg-gray-200>
    <div class="wrap" flex gap-4>
      <div class="box">
        1
      </div>
      <div class="box">
        2
      </div>
      <div class="box">
        3
      </div>
      <div class="box">
        4
      </div>
    </div>
  </div>
  <div h-500vh />
</template>

<style>
.box {
  width: 100px;
  height: 100px;
  border: 1px solid #ccc;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
}
</style>

<route lang="yaml">
meta:
  layout: empty
</route>
