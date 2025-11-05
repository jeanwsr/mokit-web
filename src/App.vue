<template>
  <n-config-provider>
    <n-layout>
      <n-layout-header bordered>
        <n-menu
          mode="horizontal"
          :options="formattedMenuOptions"
          :value="activeKey"
        />
      </n-layout-header>

      <n-layout-content content-style="padding: 24px;">
        <!-- Add router-view here -->
        <router-view />
      </n-layout-content>

      <n-layout-footer bordered>
        <n-space justify="center">
          <n-text depth="3">
            MOKIT © 2023
          </n-text>
        </n-space>
      </n-layout-footer>
    </n-layout>
  </n-config-provider>
</template>

<script setup>
import { ref, watch, computed, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { RouterLink } from 'vue-router'
import { menuOptions } from './menuOptions.js'

// const router = useRouter()
const route = useRoute()
const activeKey = ref('home')

// In App.vue script setup
const formattedMenuOptions = computed(() => {
  const routeConfig = {
    'home': { to: '/', label: 'Home' },
    'advisor': { to: '/advisor', label: 'Utility Advisor' },
    'gitlab': { 
      href: 'https://gitlab.com/jxzou/mokit', 
      label: 'GitLab Repo',
      external: true 
    },
    'docs': { 
      href: 'https://doc.mokit.xyz/', 
      label: 'Documentation',
      external: true 
    }
  }

  return menuOptions.map(item => {
    const config = routeConfig[item.key]
    if (!config) return item

    if (config.external) {
      return {
        key: item.key,
        label: () =>
          h(
            'a',
            {
              href: config.href,
              target: '_blank',
              rel: 'noopener noreferrer'
            },
            { default: () => config.label }
          )
      }
    } else {
      return {
        key: item.key,
        label: () =>
          h(
            RouterLink,
            {
              to: config.to
            },
            { default: () => config.label }
          )
      }
    }
  })
})

// Update active key based on current route
// watch(() => route.path, (newPath) => {
//   const currentOption = menuOptions.find(option => option.path === newPath)
//   if (currentOption) {
//     activeKey.value = currentOption.key
//   }
// }, { immediate: true })
watch(() => route.path, (newPath) => {
  if (newPath === '/') {
    activeKey.value = 'home'
  } else if (newPath === '/advisor') {
    activeKey.value = 'advisor'
  } else {
    // For external links, keep the current active key
  }
}, { immediate: true })

// const handleMenuSelect = (key, item) => {
//   // event?.preventDefault()
//   // event?.stopPropagation()
//   activeKey.value = key
//   if (item.path) {
//     // Use Vue Router for internal navigation
//     // router.push(item.path)
//     if (item.path.startsWith('/#')) {
//       window.location.href = item.path
//     }
//   } else if (item.href) {
//     // Only external links open in new tab
//     window.open(item.href, '_blank')
//   }

//   return false
// }
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}
</style>