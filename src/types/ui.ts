// src/types/ui.ts
export type ComponentSize = 'small' | 'default' | 'large'
export type ComponentType =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'default'

export type TableValue = string | number | boolean | null | undefined | object

export interface TableRow {
  [key: string]: TableValue
}
