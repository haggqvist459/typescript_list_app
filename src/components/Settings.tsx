import { Close } from "@/components"
import { THEMES, useTheme } from "@/contexts/ThemeContext"

type Props = {
  isOpen: boolean
  handleClose: () => void
}

const Settings = ({ isOpen, handleClose }: Props) => {
  const { setTheme } = useTheme()

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      onClick={handleClose}
    >
      <div
        className="bg-neutral-50 p-6 rounded shadow-lg w-full max-w-md mx-2"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between">
          <h2 className="text-lg font-bold mb-4">Select Theme</h2>
          <div onClick={handleClose}>
            <Close />
          </div>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2 w-full">
          {THEMES.map(item => (
            <button
              key={item}
              className="py-2 w-full rounded font-medium bg-primary text-tertiary"
              onClick={() => setTheme(item)}
              >
            {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Settings