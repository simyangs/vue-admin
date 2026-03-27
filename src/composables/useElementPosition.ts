import { ref, type Ref, type CSSProperties } from 'vue'

export function useElementPosition(triggerRef: Ref<HTMLElement | null>) {
  const dropdownStyle = ref<CSSProperties>({
    position: 'absolute',
    top: '-9999px', // 화면 밖 어딘가에 일단 둡니다.
    left: '-9999px',
    width: '0px',
    opacity: 0, // 투명하게 만듭니다.
  })

  const updatePosition = () => {
    if (!triggerRef.value) return
    const rect = triggerRef.value.getBoundingClientRect()

    dropdownStyle.value = {
      position: 'absolute',
      top: `${rect.bottom + window.scrollY}px`,
      left: `${rect.left + window.scrollX}px`,
      width: `${rect.width}px`,
      opacity: 1,
    }
  }

  return { dropdownStyle, updatePosition }
}
