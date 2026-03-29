<template>
  <div class="base-table-container" :style="{ maxHeight: computedMaxHeight }">
    <div style="display: none"><slot /></div>

    <table class="base-table">
      <thead>
        <tr>
          <th
            v-for="(col, idx) in columns"
            :key="idx"
            :style="{
              width: formatColumnWidth(col.props?.width),
              textAlign: col.props?.align || 'center',
            }"
          >
            {{ col.props?.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(item, rowIdx) in items" :key="rowIdx">
          <td
            v-for="(col, colIdx) in columns"
            :key="colIdx"
            :style="{ textAlign: col.props?.align || 'center' }"
          >
            <template v-if="isSlotObject(col.children)">
              <component :is="col.children.default" :item="item" :index="rowIdx" />
            </template>

            <template v-else-if="col.props?.prop">
              {{ item[col.props.prop] ?? '-' }}
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { useSlots, computed, type VNode, type Slot } from 'vue'
import type { TableRow } from '@/types/ui'

const props = defineProps<{
  items: TableRow[]
  maxHeight?: string | number
}>()

const slots = useSlots()

function isSlotObject(children: unknown): children is { default: Slot } {
  // 1. null이 아닌 객체여야 함
  const isObject = typeof children === 'object' && children !== null

  // 2. 배열이 아니어야 함 (VNodeArrayChildren 제외)
  const isNotArray = !Array.isArray(children)

  // 3. 'default'라는 키를 가지고 있어야 함
  // 'in' 연산자를 쓰기 위해 잠시 object로 형변환하여 체크합니다.
  return isObject && isNotArray && 'default' in (children as object)
}

// 자식(Column) 컴포넌트들을 분석하는 로직
const columns = computed(() => {
  const defaultSlot = slots.default ? slots.default() : []
  const actualNodes: VNode[] = []

  const flatten = (nodes: VNode[]) => {
    nodes.forEach((node) => {
      // Fragment(v-for 등) 처리
      if (node.type?.toString() === 'Symbol(v-fgt)') {
        if (Array.isArray(node.children)) flatten(node.children as VNode[])
      } else {
        actualNodes.push(node)
      }
    })
  }

  flatten(defaultSlot)
  return actualNodes
})

const formatColumnWidth = (width?: string | number): string => {
  if (!width) return 'auto'

  // 1. 순수 숫자(Number)인 경우 -> px 추가
  if (typeof width === 'number') {
    return `${width}px`
  }

  // 2. 문자열인데 숫자만 들어있는 경우 (예: "120") -> px 추가
  // /^\d+$/ 는 문자열이 오직 숫자로만 이루어졌는지 체크하는 정규식입니다.
  if (/^\d+$/.test(width)) {
    return `${width}px`
  }

  // 3. 이미 단위가 포함된 경우 (예: "100%", "150px", "10rem") -> 그대로 반환
  return width
}

const computedMaxHeight = computed(() => {
  if (!props.maxHeight) return 'none'
  return typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
})

defineExpose({
  getColumns: () =>
    columns.value
      .filter((col) => col.props?.prop) // 데이터가 연결된 컬럼만
      .map((col) => {
        const label = col.props?.label || ''
        const rawWidth = col.props?.width

        let excelWidth: number

        if (rawWidth) {
          // [1] 너비가 입력된 경우: px를 엑셀 단위로 변환
          // 숫자면 그대로 쓰고, 문자열(예: '150px')이면 숫자만 추출
          const pxWidth =
            typeof rawWidth === 'number'
              ? rawWidth
              : parseInt(rawWidth.toString().replace(/[^0-9]/g, '')) || 100

          excelWidth = Math.floor(pxWidth / 7.5)
        } else {
          // [2] 너비가 없는 경우: 제목 글자 수 기반 자동 계산
          // 한글은 2바이트이므로 글자 수 * 2 정도가 적당함 (최소 10)
          excelWidth = Math.max(10, label.length * 2.2)
        }

        return {
          label,
          prop: col.props?.prop as string,
          width: excelWidth, // 서버가 바로 쓸 수 있는 엑셀용 너비값
          align: col.props?.align || 'center',
        }
      }),
})
</script>

<style scoped>
/* 기존에 만들었던 .base-table 스타일 그대로 사용 */
</style>
