<template>
  <label
    class="base-checkbox"
    :class="[`is-${size}`, { 'is-checked': isChecked, 'is-disabled': disabled }]"
  >
    <input
      type="checkbox"
      :value="value"
      :name="name"
      :disabled="disabled"
      v-model="model"
      class="base-checkbox__original"
    />
    <span class="base-checkbox__inner"></span>
    <span class="base-checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type CheckboxValue = string | number | boolean

interface Props {
  value?: CheckboxValue // 체크박스가 가질 값
  label?: string // 표시될 텍스트
  name?: string // input name
  disabled?: boolean
  size?: 'small' | 'default' | 'large'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'default',
})

// v-model 연결 (단일 true/false일 수도 있고, 배열일 수도 있음)
const model = defineModel<boolean | CheckboxValue[]>()

// 현재 체크된 상태인지 계산
const isChecked = computed(() => {
  if (Array.isArray(model.value)) {
    // v-model이 배열이면 (다중 선택), 현재 value가 배열에 포함되어 있는지 확인
    return props.value !== undefined && model.value.includes(props.value)
  }
  // v-model이 단순 boolean이면 그대로 반환
  return model.value === true
})
</script>

<style scoped>
/* 이전 스타일에서 크기(size)별 분기만 추가하면 됩니다. */
.is-small .base-checkbox__inner {
  width: 14px;
  height: 14px;
}
.is-large .base-checkbox__inner {
  width: 20px;
  height: 20px;
}
/* ... 생략 ... */
</style>
