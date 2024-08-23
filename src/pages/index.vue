<script setup lang="ts">
import { TresCanvas, useRenderLoop } from '@tresjs/core'
import { OrbitControls, Stats } from '@tresjs/cientos'
import type { Mesh } from 'three'
import { TresLeches, useControls } from '@tresjs/leches'
import '@tresjs/leches/styles'
// import { EffectComposer, Vignette } from '@tresjs/post-processing'

const meshRef = ref<Mesh>(null!)

const { onLoop } = useRenderLoop()

const { color } = useControls({ color: '#fdc048' })

onLoop(({ elapsed }) => meshRef.value.rotation.x = elapsed)
</script>

<template>
  <div>
    <TresLeches />
    <TresCanvas
      clear-color="#82DBC5"
      window-size
    >
      <TresPerspectiveCamera
        :position="[3, 3, 3]"
        :look-at="[0, 0, 0]"
      />
      <TresMesh ref="meshRef">
        <TresTorusGeometry :args="[1, 0.5, 16, 32]" />
        <TresMeshBasicMaterial :color="color" />
      </TresMesh>
      <TresAmbientLight :intensity="1" />
      <OrbitControls />

      <TresAxesHelper />

      <Stats />

      <!-- <EffectComposer>
        <Vignette
          :darkness="0.9"
          :offset="0.2"
        />
      </EffectComposer> -->
    </TresCanvas>
  </div>
</template>
