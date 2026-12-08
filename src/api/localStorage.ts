import { LOCALSTORAGE_KEYS } from "@/shared/constants"

type LocalStorageKey = typeof LOCALSTORAGE_KEYS[keyof typeof LOCALSTORAGE_KEYS]

export const saveToLocalStorage = <T>(key: LocalStorageKey, data: T): void => {
  try {
    const serializedData = JSON.stringify(data)
    localStorage.setItem(key, serializedData)
  } catch (error) {
    throw new Error(`Failed to save key "${key}" to localStorage. Cause: ${error}`)
  }
}

export const loadFromLocalStorage = <T>(key: LocalStorageKey): T | null => {
  try {
    const serializedValue = localStorage.getItem(key)

    if (serializedValue === null) {
      return null
    }

    return JSON.parse(serializedValue)
  } catch (error) {
    throw new Error(`Failed to load key "${key}" to localStorage. Cause: ${error}`)
  }
}

export const deleteFromLocalStorage = (key: LocalStorageKey): void => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    throw new Error(`Failed to delete key "${key}" from localStorage. Cause: ${error}`)
  }
}

// const loadFromLocalStorage = <StoredValue>(
//   key: LocalStorageKey,
//   isStoredValue: (storedValue: unknown) => storedValue is StoredValue,
// ): StoredValue | null => {
//   const serializedValue = localStorage.getItem(key)

//   if (serializedValue === null) {
//     return null
//   }

//   const parsedValue: unknown = JSON.parse(serializedValue)

//   if (!isStoredValue(parsedValue)) {
//     throw new TypeError(`Value stored under localStorage key "${key}" does not have the expected shape`)
//   }

//   return parsedValue
// }