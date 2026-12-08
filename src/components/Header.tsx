import { useState, useRef, useEffect } from 'react'
import { useAppDispatch, clearList } from '@/redux'
import { TrashcanHeaderIcon, Modal } from '@/components'
import { useLanguage } from '@/contexts/LanguageContext'
import { translateText } from '@/features/translation/translation'
import { deleteFromLocalStorage, loadFromLocalStorage, saveToLocalStorage } from '@/api/localStorage'
import { LOCALSTORAGE_KEYS } from '@/shared/constants'

const Header = () => {

  const { language } = useLanguage()
  const dispatch = useAppDispatch()

  const [title, setTitle] = useState('')
  const [newTitle, setNewTitle] = useState('')
  const [editing, setEditing] = useState(false)
  const [pressedLongEnough, setPressedLongEnough] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    const storedTitle = loadFromLocalStorage<string>(LOCALSTORAGE_KEYS.TITLE)
    if (typeof storedTitle === 'string') {
      console.log('storedTitle: ', storedTitle)
      setTitle(storedTitle)
      return
    }

    setTitle(translateText('header', 'defaultTitle', language))
  }, [language])

  // Functions for long press on title
  const handleLongPressStart = () => {
    timerRef.current = setTimeout(() => {
      setPressedLongEnough(true)
    }, 300) // or whatever delay you want
  }

  const handleLongPressEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (pressedLongEnough) {
      setEditing(true)
      setPressedLongEnough(false)

      // Immediate focus — still counts as part of the gesture
      setTimeout(() => {
        inputRef.current?.focus()
      }, 0)
    }
  }

  // Change the title value
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewTitle(e.target.value)
  }

  const handleBlur = () => {
    const trimmed = newTitle.trim()

    if (trimmed === '') {
      deleteFromLocalStorage(LOCALSTORAGE_KEYS.TITLE)
      setTitle(translateText('header', 'defaultTitle', language))
    } else {
      setTitle(trimmed)
      saveToLocalStorage(LOCALSTORAGE_KEYS.TITLE, trimmed)
    }

    setEditing(false)
  }

  const onTrashConfirm = () => {
    dispatch(clearList())
    setShowModal(false)
  }


  return (
    <header className="flex justify-between items-baseline m-5">
      <div
        onMouseDown={handleLongPressStart}
        onMouseUp={handleLongPressEnd}
        onTouchStart={handleLongPressStart}
        onTouchEnd={handleLongPressEnd}
      >
        {editing ? (
          <input
            type="text"
            placeholder='Update title'
            value={newTitle}
            onChange={handleChange}
            onBlur={handleBlur}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.currentTarget.blur()
              }
            }}
            autoFocus
            maxLength={15}
            className="title px-1 py-1 focus:outline-none bg-transparent"
          />
        ) : (
          <h1 className="title">{title}</h1>
        )}

      </div>
      <div onClick={() => setShowModal(true)}>
        <TrashcanHeaderIcon />
      </div>
      <Modal
        isOpen={showModal}
        onCancel={() => setShowModal(false)}
        onConfirm={() => onTrashConfirm()}
        title={translateText('header', 'modalTitle', language)}
        description={translateText('header', 'modalDescription', language)}
      />
    </header>
  )
}

export default Header


