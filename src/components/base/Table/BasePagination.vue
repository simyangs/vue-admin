<script setup lang="ts">
import { computed } from 'vue'
import { ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-vue-next'

const props = defineProps<{
  page: number // 현재 페이지 (v-model)
  total: number // 전체 아이템 수
  limit: number // 한 페이지당 아이템 수
  limitOptions?: number[] // [10, 30, 50, 100] 등
  range?: number // 한 번에 보여줄 페이지 번호 개수 (기본 5개)
}>()

const emit = defineEmits<{
  (e: 'update:page', val: number): void
  (e: 'update:limit', val: number): void
  (e: 'change'): void
}>()
// 기본 건수 옵션 설정
const options = computed(() => props.limitOptions || [10, 30, 50, 100])

// 총 페이지 수 계산
const totalPages = computed(() => Math.ceil(props.total / (props.limit || 1)) || 1)

// 현재 보여줄 페이지 번호들 계산 (예: [1, 2, 3, 4, 5])
const displayedPages = computed(() => {
  const range = props.range || 5
  const current = props.page
  const total = totalPages.value

  let start = Math.max(1, current - Math.floor(range / 2))
  const end = Math.min(total, start + range - 1)

  if (end - start + 1 < range) {
    start = Math.max(1, end - range + 1)
  }

  const pages: number[] = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  return pages
})

const setPage = (newPage: number) => {
  if (newPage < 1 || newPage > totalPages.value || newPage === props.page) return
  emit('update:page', newPage)
  emit('change')
}

// 건수(Limit) 변경 시
const onLimitChange = (event: Event) => {
  const target = event.target as HTMLSelectElement
  const newLimit = Number(target.value)

  emit('update:limit', newLimit)
  emit('update:page', 1) // [중요] 건수 변경 시 1페이지로 리셋
  emit('change')
}
</script>

<template>
  <div class="base-pagination-container">
    <div class="pagination-left">
      <select :value="limit" class="limit-select" @change="onLimitChange">
        <option v-for="opt in options" :key="opt" :value="opt">{{ opt }}개씩 보기</option>
      </select>
    </div>

    <div class="pagination-center">
      <button class="nav-btn" :disabled="page === 1" @click="setPage(1)">
        <ChevronsLeft :size="14" />
      </button>
      <button class="nav-btn" :disabled="page === 1" @click="setPage(page - 1)">
        <ChevronLeft :size="14" />
      </button>

      <div class="page-numbers">
        <button
          v-for="p in displayedPages"
          :key="p"
          class="page-btn"
          :class="{ active: p === page }"
          @click="setPage(p)"
        >
          {{ p }}
        </button>
      </div>

      <button class="nav-btn" :disabled="page === totalPages" @click="setPage(page + 1)">
        <ChevronRight :size="14" />
      </button>
      <button class="nav-btn" :disabled="page === totalPages" @click="setPage(totalPages)">
        <ChevronsRight :size="14" />
      </button>
    </div>

    <div class="pagination-right"></div>
  </div>
</template>
