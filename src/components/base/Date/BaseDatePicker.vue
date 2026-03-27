<template>
  <div class="base-datepicker-wrapper">
    <VueDatePicker
      :locale="ko"
      v-model="date"
      :formats="{ input: 'yyyy-MM-dd' }"
      model-type="yyyy-MM-dd"
      :placeholder="placeholder"
      :range="range"
      :teleport="true"
      auto-apply
      aria-labels="calendar"
      handle-minimizable
      :time-config="{ enableTimePicker: false }"
      @update:model-value="handleDateChange"
    >
      <template #input-icon>
        <Calendar :size="14" class="calendar-icon" />
      </template>
    </VueDatePicker>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ko } from 'date-fns/locale'
import '@vuepic/vue-datepicker/dist/main.css' // 라이브러리 기본 CSS
import { Calendar } from 'lucide-vue-next'
import { VueDatePicker } from '@vuepic/vue-datepicker'

const props = defineProps<{
  modelValue: DateModel
  placeholder?: string
  range?: boolean // 범위 선택 모드 여부
}>()

type DateModel = string | string[] | null

const emit = defineEmits<{
  (e: 'update:modelValue', value: DateModel): void
}>()

const date = ref<DateModel>(props.modelValue)

// 내부 상태가 변하면 부모에게 전달
const handleDateChange = (val: DateModel) => {
  console.log(val)
  emit('update:modelValue', val)
}

// 외부(부모)에서 값이 변하면 내부 상태 동기화
watch(
  () => props.modelValue,
  (newVal) => {
    date.value = newVal
  },
)
</script>

<style>
/* 라이브러리 내부 스타일을 한화 오렌지 + 32px로 강제 수정 */
:root {
  --dp-input-padding: 6px 30px 6px 10px; /* 인풋 내부 여백 */
  --dp-font-size: 13px;
  --dp-border-radius: 2px;
  --dp-primary-color: var(--hw-orange); /* 한화 오렌지 */
  --dp-border-color: var(--hw-border);
  --dp-menu-min-width: 260px;
}

/* 인풋 높이를 32px로 고정 */
.dp__input {
  height: var(--admin-h) !important;
  font-family: inherit;
  border-color: var(--hw-border) !important;
}

.dp__input:focus {
  border-color: var(--hw-orange) !important;
  box-shadow: 0 0 0 2px rgba(243, 115, 33, 0.1);
}

.calendar-icon {
  margin-left: 8px;
  color: #999;
}

/* 오늘 날짜 표시 및 선택된 날짜 오렌지 포인트 */
.dp__today {
  border: 1px solid var(--hw-orange);
}
</style>
