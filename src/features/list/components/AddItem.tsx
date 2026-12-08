import { useState, useRef } from 'react'
import { addItem, useAppDispatch } from '@/redux'
import { ListAdd } from '@/components/icons'
import { IconButton } from '@/components/ui'

const AddItem = () => {

  const dispatch = useAppDispatch()
  const [value, setValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleAddItemClick = (value: string) => {
    const trimmed = value.trim()
    if (!trimmed) return
    dispatch(addItem(trimmed))
    setValue('')
  }


  return (
    <div className="flex flex-row mx-5 mt-5 justify-between items-center space-x-1 border-b-2 border-b-tertiary">
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="focus:outline-none text-tertiary"
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            handleAddItemClick(value)
          }
        }}
      />
      <IconButton onClick={() => handleAddItemClick(value)}>
        <ListAdd className='size-9 text-ternary' />
      </IconButton>
    </div>
  )
}

export default AddItem

