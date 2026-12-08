import { useAppSelector, selectItems, useAppDispatch, reorderItem, toggleCompletion, deleteItem, selectVisibilityFilter } from '@/redux'
import { ListItemData } from '@/shared/types'
import { ListItem } from '@/components'
import { usePointerDragReorder } from '@/shared/hooks/usePointerDragReorder'

const List = () => {

  const items = useAppSelector(selectItems)
  const activeFilter = useAppSelector(selectVisibilityFilter)
  const dispatch = useAppDispatch()

  const { activeDragItemId, dropTargetItemId, getDragHandleProps } = usePointerDragReorder({
    onReorder: (draggedItemId, targetItemId) => dispatch(reorderItem({ draggedItemId, targetItemId })),
  })

  return (
    <div
      className='flex flex-col items-center mx-5'
    >
      {items.map((item: ListItemData) => (
        <div
          key={item.id}
          data-list-item-id={item.id}
          className={`w-full my-1 ${item.id === activeDragItemId ? 'opacity-50' : ''} ${item.id === dropTargetItemId ? 'outline-tertiary outline-1 rounded-xl' : ''}`}
        >
          <ListItem
            text={item.text}
            completed={item.completed}
            onToggle={() => dispatch(toggleCompletion(item.id))}
            onDelete={() => dispatch(deleteItem(item.id))}
            activeFilter={activeFilter}
            dragHandleProps={getDragHandleProps(item.id)}
          />
        </div>
      ))}
    </div>
  )
}

export default List