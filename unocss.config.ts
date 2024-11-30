import {
  defineConfig,
  presetAttributify,
  presetIcons,
  presetUno,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

// https://unocss.dev/config/
export default defineConfig({
  theme: {
    colors: {
      primary: 'var(--el-color-primary)',
    },
  },
  shortcuts: [
    {
      'flex-center': 'flex justify-center items-center',
    },
  ],
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({ scale: 1.2, warn: true, collections: { custom: { c: `<svg viewBox='0 0 256 256' width='1em' height='1em' xmlns='http://www.w3.org/2000/svg' ><path fill='currentColor' d='M224 116h-24a4 4 0 0 0 0 8h19.91A92.13 92.13 0 0 1 132 211.91V91.71a28 28 0 1 0-8 0v120.2A92.13 92.13 0 0 1 36.09 124H56a4 4 0 0 0 0-8H32a4 4 0 0 0-4 4a100 100 0 0 0 200 0a4 4 0 0 0-4-4M108 64a20 20 0 1 1 20 20a20 20 0 0 1-20-20'/></svg>`, d: `<svg viewBox='0 0 256 256' width='1em' height='1em' xmlns='http://www.w3.org/2000/svg' ><path fill='currentColor' d='M224 116h-24a4 4 0 0 0 0 8h19.91A92.13 92.13 0 0 1 132 211.91V91.71a28 28 0 1 0-8 0v120.2A92.13 92.13 0 0 1 36.09 124H56a4 4 0 0 0 0-8H32a4 4 0 0 0-4 4a100 100 0 0 0 200 0a4 4 0 0 0-4-4M108 64a20 20 0 1 1 20 20a20 20 0 0 1-20-20'/></svg>` } } }),
  ],
  transformers: [
    transformerDirectives(),
    transformerVariantGroup(),
  ],
})
