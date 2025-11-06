<template>
  <n-config-provider>
    <n-layout>
      <!-- <n-layout-header bordered>
        <n-menu
          mode="horizontal"
          :options="menuOptions"
          :value="activeKey"
          @update:value="handleMenuSelect"
        />
      </n-layout-header> -->

      <n-layout-content content-style="padding: 24px;">
        <div class="advisor-container">
          <n-space vertical size="large">
            <n-h1>MOKIT Utility Advisor</n-h1>
            <n-h2 prefix="bar">Utilities for Wavefunction Conversion</n-h2>

            <!-- alert: still under develop -->
            <n-alert title="Note: This feature is still under development." type="warning" closable>
            </n-alert>

            <!-- Selection Area -->
            <n-card title="Program Selection">
              <n-grid :cols="2" :x-gap="24">
                <n-gi>
                  <n-form-item label="From:" path="programA">
                    <n-select v-model:value="selectedProgramA" :options="programOptions"
                      placeholder="Select First Program" :loading="loading" @update:value="updateGuidelines" />
                  </n-form-item>
                </n-gi>
                <n-gi>
                  <n-form-item label="To:" path="programB">
                    <n-select v-model:value="selectedProgramB" :options="programOptions"
                      placeholder="Select Second Program" :loading="loading" @update:value="updateGuidelines" />
                  </n-form-item>
                </n-gi>
              </n-grid>
            </n-card>

            <!-- Loading State -->
            <n-alert v-if="loading" title="Loading" type="info" closable>
              Loading library data...
            </n-alert>

            <!-- Error State -->
            <n-alert v-if="error" title="Error" type="error" closable @close="error = ''">
              {{ error }}
            </n-alert>

            <!-- No Selection -->
            <n-card v-if="showNoSelection" title="Selection Required">
              <n-empty description="Please select two different programs">
                <template #icon>
                  <n-icon>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48">
                      <path fill="currentColor"
                        d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                  </n-icon>
                </template>
              </n-empty>
            </n-card>

            <!-- Guidelines Display -->
            <n-card v-if="showGuidelines"
              :title="`Conversion: ${programNames[selectedProgramA]} → ${programNames[selectedProgramB]}`">
              <n-space vertical size="large">
                <!-- Command Line Example -->
                <template v-for="i in getCommandLineCount" :key="`cmdline-${i}`">
                  <div class="guideline-set" :class="`set-${i}`">

                    <n-h3 v-if="hasMultipleOptions" class="option-title">
                      Option {{ i }}
                    </n-h3>
                    <n-thing title="Command Line Example">
                      <template #description>
                        <n-code :code="currentGuidelines[`cmdline${i > 1 ? i : ''}`] || 'To be added.'" language="bash"
                          block />
                      </template>
                    </n-thing>

                    <n-thing v-if="currentGuidelines.cmdlineAdditional" title="Additional Command Line Examples">
                      <template #description>
                        <n-code :code="formatCommandLine(currentGuidelines[`cmdlineAdditional${i > 1 ? i : ''}`])"
                          language="bash" block />
                      </template>
                    </n-thing>

                    <n-thing title="Detailed Guide">
                      <template #description>
                        <div v-html="currentGuidelines[`detail${i > 1 ? i : ''}`] || '<p>To be added.</p>'"
                          class="detailed-guide" />
                      </template>
                    </n-thing>

                  </div>
                </template>

                <!-- No Guidelines -->
                <n-thing v-if="isGuidelinesEmpty">
                  No conversion tools are available for the selected program pair. Please consider submitting a feature
                  request or
                  contributing to the MOKIT project to help expand the library.
                </n-thing>



              </n-space>
            </n-card>
          </n-space>
        </div>
      </n-layout-content>

      <!-- <n-layout-footer bordered>
        <n-space justify="center">
          <n-text depth="3">MOKIT © 2023</n-text>
        </n-space>
      </n-layout-footer> -->
    </n-layout>
  </n-config-provider>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
// import { menuOptions } from '../menuOptions.js'
import jsyaml from 'js-yaml'  // Add this import

// Reactive data
const selectedProgramA = ref('')
const selectedProgramB = ref('')
const guidelinesMap = ref({})
const programNames = ref({})
const programs = ref([])
const loading = ref(true)
const error = ref('')

// Menu
const activeKey = ref('advisor')

// Computed properties
const programOptions = computed(() => {
  return programs.value.map(program => ({
    label: programNames.value[program],
    value: program
  }))
})

const showNoSelection = computed(() => {
  return (!selectedProgramA.value || !selectedProgramB.value || selectedProgramA.value === selectedProgramB.value) && !loading.value && !error.value
})

const showGuidelines = computed(() => {
  return selectedProgramA.value && selectedProgramB.value && selectedProgramA.value !== selectedProgramB.value && !loading.value
})

const currentGuidelines = computed(() => {
  if (!selectedProgramA.value || !selectedProgramB.value || selectedProgramA.value === selectedProgramB.value) {
    return {}
  }

  const key = `${selectedProgramA.value}-${selectedProgramB.value}`
  return guidelinesMap.value[key] || {}
})

const getCommandLineCount = computed(() => {
  let count = 0;
  for (let i = 1; i <= 5; i++) {
    const key = i === 1 ? 'cmdline' : `cmdline${i}`;
    if (currentGuidelines.value[key]) {
      count = i;
    }
  }
  return count;
})



const isGuidelinesEmpty = computed(() => {
  return Object.keys(currentGuidelines.value).length === 0 || getCommandLineCount.value === 0
})

const hasMultipleOptions = computed(() => {
  return getCommandLineCount.value > 1
})



const formatCommandLine = (cmd) => {
  if (Array.isArray(cmd)) {
    return cmd.join('\n')
  }
  return cmd
}

// Also update the main cmdline to handle arrays
// const formattedCmdline = computed(() => {
//   if (!currentGuidelines.value.cmdline) return 'To be added.'
//   if (Array.isArray(currentGuidelines.value.cmdline)) {
//     return currentGuidelines.value.cmdline.join('\n')
//   }
//   return currentGuidelines.value.cmdline
// })

const loadLibraryData = async () => {
  try {
    loading.value = true
    error.value = ''

    // Load YAML file from public directory
    const response = await fetch('/data/program-guidelines.yaml')

    if (!response.ok) {
      throw new Error(`error! status: ${response.status}`)
    }

    const yamlText = await response.text()
    const data = jsyaml.load(yamlText)  // Parse YAML

    guidelinesMap.value = data.guidelinesMap
    programNames.value = data.programNames
    programs.value = data.programs

  } catch (err) {
    console.error('Error loading library data:', err)
    error.value = 'Failed to load library data. Please refresh the page.'
  } finally {
    loading.value = false
  }
}

const updateGuidelines = () => {
  // This is handled by computed properties
  console.log('Selected programs:', selectedProgramA.value, selectedProgramB.value)
}

// Lifecycle
onMounted(() => {
  loadLibraryData()
})
</script>

<style scoped>
.advisor-container {
  max-width: 1200px;
  margin: 0 auto;
}

.detailed-guide {
  line-height: 1.8;
}

.detailed-guide ul {
  margin-left: 20px;
  margin-bottom: 15px;
}

.detailed-guide li {
  margin-bottom: 8px;
}

:deep(.n-code) {
  margin: 8px 0;
}

.guideline-set {
  margin-bottom: 2rem;
  padding: 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background-color: #fafafa;
}

.guideline-set:not(:last-child) {
  margin-bottom: 2rem;
}

/* Optional: Different background for different sets */
.guideline-set.set-2 {
  background-color: #f8f9fa;
  border-color: #dae0e5;
}

.guideline-set.set-3 {
  background-color: #f0f8ff;
  border-color: #cce5ff;
}
</style>