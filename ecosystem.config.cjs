module.exports = {
  apps: [
    {
      name: 'my-nuxt',
      cwd: './',
      script: './.output/server/index.mjs',
      args: 'start',
      exec_mode: 'cluster',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
    }
  ]
}

