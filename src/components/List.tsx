import { DragEvent } from 'react'
import { useAppSelector, selectItems, useAppDispatch, toggleCompletion, deleteItem, selectVisibilityFilter, reorderItem } from '@/redux'
import { ListItemData } from '@/shared/types'
import { ListItem } from '@/components'


const List = () => {

  const items = useAppSelector(selectItems)
  const activeFilter = useAppSelector(selectVisibilityFilter)
  const dispatch = useAppDispatch()

  const handleItemDrop = (event: DragEvent<HTMLDivElement>, targetItemId: string) => {
    const draggedItemId = event.dataTransfer.getData('itemId')
    dispatch(reorderItem({ draggedItemId, targetItemId }))
  }

  return (
    <div
      className='flex flex-col items-center mx-5'
    >
      {items.map((item: ListItemData) => (
        <div
          key={item.id}
          className='w-full'
          draggable
          onDragStart={event => { event.dataTransfer.setData('itemId', item.id) }}
          onDragOver={event => {
            event.preventDefault()
            event.dataTransfer.dropEffect = 'move'
          }}
          onDrop={event => { handleItemDrop(event, item.id) }}
        >
          <ListItem
            text={item.text}
            completed={item.completed}
            onToggle={() => dispatch(toggleCompletion(item.id))}
            onDelete={() => dispatch(deleteItem(item.id))}
            activeFilter={activeFilter}
          />
        </div>
      ))}
    </div>
  )
}

export default List
