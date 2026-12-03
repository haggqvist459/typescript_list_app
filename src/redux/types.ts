import { VisibilityFilterData, ListItemData } from "@/shared/types"

export type ListState = {
  title: string,
  visibilityFilter: VisibilityFilterData
  items: ListItemData[]
}

export type ReorderItemPayload = {
  draggedItemId: string
  targetItemId: string
}