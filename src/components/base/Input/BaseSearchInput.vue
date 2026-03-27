<template>
  <div class="base-search-input">
    <input
      type="text"
      class="base-input"
      v-model="model"
      v-bind="$attrs"
      :placeholder="placeholder"
      readonly
      @click="$emit('open-popup')"
    />
    <button type="button" class="btn-search" @click="$emit('open-popup')">
      <Search :size="16" stroke-width="2.5" />
    </button>
  </div>
</template>

<script setup lang="ts">
import { Search } from 'lucide-vue-next'
import './style.css'

defineOptions({ inheritAttrs: false })
defineProps<{ placeholder?: string }>()
defineEmits(['update:modelValue', 'open-popup'])
const model = defineModel<string | number>()
</script>
