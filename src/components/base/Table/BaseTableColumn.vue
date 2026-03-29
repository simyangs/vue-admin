<script setup lang="ts" generic="T extends TableRow">
import type { VNodeChild } from 'vue'
import type { TableRow } from '@/types/ui'

// 실제 렌더링은 부모(BaseTable)가 하므로, 여기서는 Props 정의만 합니다.
defineProps<{
  label: string // 헤더 제목
  prop?: keyof T | string // 데이터 키 (item[prop])
  width?: string | number
  align?: 'left' | 'center' | 'right'
}>()

defineSlots<{
  default(props: {
    item: T // 우리가 만든 공통 Row 타입
    index: number // 행 인덱스
  }): VNodeChild // 슬롯이 반환하는 것은 VNode들이므로 여기선 any가 허용됩니다 (Vue 표준)
}>()
</script>
