// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@unocss/nuxt',
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui'
  ],
  build: {
    transpile: [],
    // 减少并行处理
    parallel: false,
    // 启用缓存
    cache: true
  },

  // Nitro 配置优化
  nitro: {
    // 减少预设大小
    preset: 'node-server',
    // 启用压缩
    compressPublicAssets: true,
    // 优化服务端打包
    minify: true
  },

  // 开发特性关闭
  devtools: { enabled: false },
  ssr: true,

  // 源文件配置
  sourcemap: {
    server: false,
    client: false
  }
})