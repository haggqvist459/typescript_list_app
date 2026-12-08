import { VisibilityFilterData, ListItemData } from "@/features/list/types"

export type ListState = {
  visibilityFilter: VisibilityFilterData
  items: ListItemData[]
}

export type ReorderItemPayload = {
  draggedItemId: string
  targetItemId: string
}