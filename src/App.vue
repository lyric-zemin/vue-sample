<script lang="ts" setup>
import { useRegisterSW } from 'virtual:pwa-register/vue'

const { needRefresh, updateServiceWorker } = useRegisterSW()

function close() {
  needRefresh.value = false
}
</script>

<template>
  <div>
    <RouterView />

    <div v-if="needRefresh" text-center>
      <div>
        新内容可用，点击刷新按钮进行更新
      </div>
      <div space-x-2xl>
        <button @click="updateServiceWorker()">
          刷新
        </button>
        <button @click="close">
          关闭
        </button>
      </div>
    </div>
  </div>
</template>
