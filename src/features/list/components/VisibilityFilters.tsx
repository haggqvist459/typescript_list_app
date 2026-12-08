import { useLanguage } from '@/contexts/LanguageContext'
import { translateText } from '@/features/translation/translation'
import { useAppDispatch, setVisibilityFilter, useAppSelector, selectVisibilityFilter } from '@/redux'
import { VISIBILITY_FILTERS } from '../constants'
import { VisibilityFilterData } from '@/features/list/types'


const VisibilityFilters = () => {

  const { language } = useLanguage()
  const dispatch = useAppDispatch()
  const activeFilter = useAppSelector(selectVisibilityFilter)

  return (
    <div className="flex justify-between mx-5 my-2">
      {Object.values(VISIBILITY_FILTERS).map((filter: VisibilityFilterData) => (
        <button
          key={filter}
          className={`menu-option ${filter === activeFilter ? 'underline inline-block' : ''}`}
          onClick={() => dispatch(setVisibilityFilter(filter))}
          >
          {translateText('visibilityFilters', filter, language)}
        </button>
      ))}
    </div>
  )
}

export default VisibilityFilters