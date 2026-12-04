import { configureStore } from "@reduxjs/toolkit"
import listReducer from '@/redux/listSlice'
import { saveToLocalStorage } from "@/shared/localStorage"
import { LOCALSTORAGE_KEYS } from "@/shared/constants"

  
  export const store = configureStore({
    reducer: {
      list: listReducer,
    }
  })
  
  // Save to localStorage on any state change
  store.subscribe(() => {
    saveToLocalStorage(LOCALSTORAGE_KEYS.GROCERY_LIST, store.getState().list)
  })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch