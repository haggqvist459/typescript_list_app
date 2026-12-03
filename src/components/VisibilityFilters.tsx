import { useAppDispatch, setVisibilityFilter, useAppSelector, selectVisibilityFilter } from '@/redux'
import { VISIBILITY_FILTERS } from '@/shared/constants'
import { VisibilityFilterData } from '@/shared/types'


const VisibilityFilters = () => {

  const dispatch = useAppDispatch()
  const activeFilter = useAppSelector(selectVisibilityFilter)

  return (
    <div className="flex justify-between mx-5 my-2">
      {Object.values(VISIBILITY_FILTERS).map((filter: VisibilityFilterData) => (
        <button
          key={filter}
          className={`menu-option ${filter === activeFilter ? 'underline inline-block' : ''}`}
          onClick={() => dispatch(setVisibilityFilter(filter))}>
          {filter}
        </button>
      ))}
    </div>
  )
}

export default VisibilityFilters