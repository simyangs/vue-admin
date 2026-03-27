<template>
  <button
    class="base-button"
    :class="[`is-${type}`, `is-${size}`, { 'is-loading': loading }]"
    :disabled="disabled || loading"
    :type="nativeType"
  >
    <span v-if="loading" class="loader"></span>
    <slot />
  </button>
</template>

<script setup lang="ts">
import type { ComponentSize, ComponentType } from '@/types/ui'

interface Props {
  type?: ComponentType
  size?: ComponentSize
  nativeType?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'default',
  size: 'default',
  nativeType: 'button',
})
</script>
