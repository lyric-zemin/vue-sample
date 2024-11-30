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

  <div my-4 flex-center flex-col space-y-4>
    <VButton>Button</VButton>
    <RainbowButton>Button</RainbowButton>

    <button
      bg="gradient-to-r clip-text"
      rounded-3xl from-green-500 to-blue-500
      text="transparent lg"
      font="bold"
      transition="all ease-linear"
      p="2"
      hover="bg-clip-border text-white"
      active="from-green-600 to-blue-600"
    >
      Rainbow Text
    </button>

    <button
      rounded
      bg="transparent"
      p="2"
      class="rainbow-border"
    >
      Image Text
    </button>

    <button
      rounded
      class="move-border"
    >
      <div
        size-full
        rounded
        bg-white
        p="2"
      >
        Move Text
      </div>
    </button>
  </div>
</template>

<style>
.rainbow-border {
  border-width: 30px;

  border-image-source: url('/border-diamonds.png');
  border-image-slice: 30 30 30 30;
  border-image-width: 20px;
  /* border-image-outset: 10px; */
  border-image-repeat: space;

  transition: ease-out 100ms;
}

.rainbow-border:hover {
  border-image-width: 10px;
}

.move-border {
  border-width: 10px;
  border-color: transparent;

  background-image: repeating-linear-gradient(
    45deg,
    #3f87a6 0,
    #ebf8e1 10px,
    #f69d3c 20px
  );
  /* background-size: 20px 20px; */
  background-origin: border-box;
  background-position: 0;

  transition: cubic-bezier(0.42, 0, 0, 2.32) 100ms;
}

.move-border:hover {
  background-position: 20px;
}
</style>
