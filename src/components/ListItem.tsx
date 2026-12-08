import { useState, useRef, type SyntheticEvent } from 'react'
import { CheckboxIcon, TrashcanIcon } from "@/components"
import { VISIBILITY_FILTERS } from '@/shared/constants'
import type { DragHandleEventHandlers } from '@/shared/hooks/usePointerDragReorder'
import Bars from './icons/Bars'

type Props = {
  text: string,
  completed: boolean,
  onDelete: () => void,
  onToggle: () => void,
  activeFilter: (typeof VISIBILITY_FILTERS)[keyof typeof VISIBILITY_FILTERS],
  dragHandleProps: DragHandleEventHandlers
}

const stopEventPropagation = (event: SyntheticEvent) => event.stopPropagation()

const ListItem = ({ text, completed, onDelete, onToggle, activeFilter, dragHandleProps }: Props) => {

  const [showDelete, setShowDelete] = useState(true)
  const [isSliding, setIsSliding] = useState(false)

  const touchStartX = useRef(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStartX.current

    // Trigger show if swiped left more than 30px
    if (deltaX < -30) setShowDelete(true)
    // Optional: hide if swiped right
    if (deltaX > 30) setShowDelete(false)
  }

  const handleToggle = () => {
    setIsSliding(true)

    // wait for animation to complete before toggling state
    setTimeout(() => {
      setIsSliding(false)
      onToggle()
    }, 300) // match your transition duration
  }

  return (
    <div
      className={`flex bg-secondary rounded-xl items-center justify-between transition-transform duration-300 ease-in-out ${isSliding
        ? activeFilter === VISIBILITY_FILTERS.UNMARKED
          ? 'translate-x-full'
          : activeFilter === VISIBILITY_FILTERS.MARKED
            ? '-translate-x-full'
            : ''
        : 'translate-x-0'
        }`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div onClick={handleToggle} className="flex flex-grow items-center space-x-1">
        <CheckboxIcon completed={completed} />
        <span className={`item-text text-tertiary ${completed ? 'line-through' : ''}`}>{text}</span>
      </div>

      <button
        type='button'
        aria-label={`Reorder ${text}`}
        className='touch-none'
        onTouchStart={stopEventPropagation}
        onTouchEnd={stopEventPropagation}
        {...dragHandleProps}
      >
        <Bars />
      </button>

      <div
        className={`py-2 transition-all duration-300 overflow-hidden ${showDelete ? 'w-8 opacity-100' : 'w-0 opacity-0'
          }`}
        onClick={onDelete}
      >
        <div className="flex space-x-4">
          <TrashcanIcon completed={completed} />
        </div>
      </div>
    </div >
  )
}

export default ListItem
