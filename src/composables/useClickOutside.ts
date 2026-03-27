import { onMounted, onUnmounted, type Ref } from 'vue'

export function useClickOutside(elRef: Ref<HTMLElement | null>, callback: () => void) {
  const handler = (e: MouseEvent) => {
    // 클릭된 대상이 elRef 내부가 아닐 때만 콜백 실행
    if (elRef.value && !elRef.value.contains(e.target as Node)) {
      callback()
    }
  }

  onMounted(() => window.addEventListener('click', handler, true))
  onUnmounted(() => window.removeEventListener('click', handler, true))
}
