import { configureStore } from "@reduxjs/toolkit"
import listReducer from '@/features/list/listSlice'
import { saveToLocalStorage, LOCALSTORAGE_KEYS } from "@/localStorage"


export const store = configureStore({
  reducer: {
    list: listReducer,
  }
})

store.subscribe(() => { saveToLocalStorage(LOCALSTORAGE_KEYS.GROCERY_LIST, store.getState().list) })

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch