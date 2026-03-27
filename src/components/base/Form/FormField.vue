<template>
  <div class="admin-form-item" :class="{ 'has-error': error }">
    <label class="admin-label">
      <span v-if="required" class="required-star">*</span>
      {{ label }}
    </label>

    <div class="admin-content">
      <div class="input-wrapper">
        <slot />
      </div>
      <p v-if="error" class="error-text">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import './style.css'

defineProps<{
  label?: string
  error?: string // 에러 메시지 내용
  required?: boolean // 필수 여부 (*)
}>()
</script>
