<template>
  <div class="base-input-wrapper">
    <input
      v-model="model"
      v-bind="$attrs"
      :type="type"
      class="base-input"
      :class="[`is-${size}`, { 'is-disabled': disabled }]"
      :disabled="disabled"
    />
  </div>
</template>

<script setup lang="ts">
import type { ComponentSize } from '@/types/ui'

defineOptions({ inheritAttrs: false }) // 래퍼가 아닌 input에 속성 전달

interface Props {
  type?: string
  size?: ComponentSize
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  size: 'default',
})

const model = defineModel<string | number>()
</script>
