export interface SelectOption {
  label: string
  value: string | number | boolean
  disabled?: boolean
}

export interface BaseSelectProps {
  modelValue?: string | number | boolean
  options: SelectOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: 'small' | 'default' | 'large'
}
