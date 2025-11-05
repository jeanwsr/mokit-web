<template>
  <n-config-provider>
    <n-layout>
      <n-layout-header bordered>
        <n-menu
          mode="horizontal"
          :options="menuOptions"
          :value="activeKey"
          @update:value="handleMenuSelect"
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
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { menuOptions } from './menuOptions.js'

const router = useRouter()
const route = useRoute()
const activeKey = ref('home')

// Update active key based on current route
watch(() => route.path, (newPath) => {
  const currentOption = menuOptions.find(option => option.path === newPath)
  if (currentOption) {
    activeKey.value = currentOption.key
  }
}, { immediate: true })

const handleMenuSelect = (key, item) => {
  activeKey.value = key
  if (item.path) {
    // Use Vue Router for internal navigation
    // router.push(item.path)
    if (item.path.startsWith('/#')) {
      window.location.href = item.path
    }
  } else if (item.href) {
    // Only external links open in new tab
    window.open(item.href, '_blank')
  }

  // return false
}
</script>

<style>
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
}
</style>