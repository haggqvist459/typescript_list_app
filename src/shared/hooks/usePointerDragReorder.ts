import { useState, type PointerEvent as ReactPointerEvent } from 'react'

const PRIMARY_POINTER_BUTTON = 0
const LIST_ITEM_SELECTOR = '[data-list-item-id]'

export type DragHandleEventHandlers = {
  onPointerDown: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onPointerMove: (event: ReactPointerEvent<HTMLButtonElement>) => void
  onPointerUp: () => void
  onPointerCancel: () => void
}

type UsePointerDragReorderParams = {
  onReorder: (draggedItemId: string, targetItemId: string) => void
}

const findListItemIdAtPoint = (viewportX: number, viewportY: number): string | null => {
  const elementAtPoint = document.elementFromPoint(viewportX, viewportY)
  const listItemElement = elementAtPoint?.closest<HTMLElement>(LIST_ITEM_SELECTOR)
  return listItemElement?.dataset.listItemId ?? null
}

export const usePointerDragReorder = ({ onReorder }: UsePointerDragReorderParams) => {
  const [activeDragItemId, setActiveDragItemId] = useState<string | null>(null)
  const [dropTargetItemId, setDropTargetItemId] = useState<string | null>(null)

  const resetDragState = () => {
    setActiveDragItemId(null)
    setDropTargetItemId(null)
  }

  const getDragHandleProps = (itemId: string): DragHandleEventHandlers => ({
    onPointerDown: event => {
      if (event.button !== PRIMARY_POINTER_BUTTON) return
      event.currentTarget.setPointerCapture(event.pointerId)
      setActiveDragItemId(itemId)
    },
    onPointerMove: event => {
      if (activeDragItemId !== itemId) return
      const itemIdUnderPointer = findListItemIdAtPoint(event.clientX, event.clientY)
      setDropTargetItemId(itemIdUnderPointer === itemId ? null : itemIdUnderPointer)
    },
    onPointerUp: () => {
      if (activeDragItemId !== itemId) return
      if (dropTargetItemId !== null) onReorder(itemId, dropTargetItemId)
      resetDragState()
    },
    onPointerCancel: resetDragState,
  })

  return { activeDragItemId, dropTargetItemId, getDragHandleProps }
}