<template>
  <div
    ref="selectRef"
    class="base-select"
    :class="[`is-${size}`, { 'is-open': isOpen, 'is-disabled': disabled }]"
  >
    <div class="base-select__trigger" @click="toggleDropdown">
      <span v-if="!selectedLabel" class="placeholder">{{ placeholder }}</span>
      <span v-else class="label">{{ selectedLabel }}</span>

      <span class="suffix-icon">
        <span v-if="clearable && model && !disabled" class="icon-clear" @click.stop="handleClear"
          >×</span
        >
        <span class="icon-arrow" :class="{ 'is-reverse': isOpen }">▼</span>
      </span>
    </div>

    <Teleport to="body">
      <Transition name="slide-up" @before-enter="updatePosition">
        <ul v-if="isOpen" class="base-select-dropdown" :style="dropdownStyle">
          <li
            v-for="option in options"
            :key="String(option.value)"
            class="base-select-dropdown__item"
            :class="{
              'is-active': model === option.value,
              'is-disabled': option.disabled,
            }"
            @click="selectOption(option)"
          >
            {{ option.label }}
            <span v-if="model === option.value" class="check-mark">✓</span>
          </li>

          <li v-if="options.length === 0" class="base-select-dropdown__empty">
            데이터가 없습니다.
          </li>
        </ul>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import type { BaseSelectProps, SelectOption } from './types'
import { useClickOutside } from '@/composables/useClickOutside'
import { useElementPosition } from '@/composables/useElementPosition'
import './style.css'
// Props 정의 (withDefaults로 기본값 설정)
const props = withDefaults(defineProps<BaseSelectProps>(), {
  placeholder: '선택하세요',
  size: 'default',
  clearable: false,
  disabled: false,
})

// Emits 정의
const emit = defineEmits<{
  change: [value: string | number | boolean]
  clear: []
}>()

// v-model (Vue 3.4+)
const model = defineModel<string | number | boolean>()

// 상태 관리
const isOpen = ref(false)
const selectRef = ref<HTMLElement | null>(null)

// Composable 연결 (위치 계산 및 외부 클릭 감지)
const { dropdownStyle, updatePosition } = useElementPosition(selectRef)

// 현재 선택된 라벨 계산
const selectedLabel = computed(() => {
  return props.options.find((opt) => opt.value === model.value)?.label || ''
})

// 드롭다운 토글
const toggleDropdown = async () => {
  if (props.disabled) return

  isOpen.value = !isOpen.value

  if (isOpen.value) {
    updatePosition()
  }
}

// 옵션 선택 로직
const selectOption = (option: SelectOption) => {
  if (option.disabled) return
  model.value = option.value
  emit('change', option.value)
  isOpen.value = false
}

// 클리어 로직
const handleClear = () => {
  model.value = undefined
  emit('clear')
  isOpen.value = false
}

// 바깥 클릭 시 닫기
useClickOutside(selectRef, () => {
  isOpen.value = false
})

// 윈도우 이벤트 감시 (열려있을 때만 위치 업데이트)
watch(isOpen, (newVal) => {
  if (newVal) {
    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
  } else {
    window.removeEventListener('scroll', updatePosition, true)
    window.removeEventListener('resize', updatePosition)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updatePosition, true)
  window.removeEventListener('resize', updatePosition)
})
</script>
