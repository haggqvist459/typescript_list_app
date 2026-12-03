import { configureStore } from "@reduxjs/toolkit"
import listReducer from '@/redux/listSlice'
import { loadFromLocalStorage, saveToLocalStorage } from "@/shared/localStorage"
import { LOCALSTORAGE_KEYS, VISIBILITY_FILTERS } from "@/shared/constants"
import { ListState } from "./types"

const preloadedState = {
    list: loadFromLocalStorage<ListState>(LOCALSTORAGE_KEYS.GROCERY_LIST) ?? {
      title: 'A Simple List',
      visibilityFilter: VISIBILITY_FILTERS.UNMARKED,
      items: [],
    },
  }
  
  export const store = configureStore({
    reducer: {
      list: listReducer,
    },
    preloadedState,
  })
  
  // Save to localStorage on any state change
  store.subscribe(() => {
    saveToLocalStorage(LOCALSTORAGE_KEYS.GROCERY_LIST, store.getState().list)
  })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch