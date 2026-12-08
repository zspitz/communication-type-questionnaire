import { expect } from 'vitest'

export const getArrayItem = <T>(array: readonly T[], index: number) => {
    const item: T | undefined = array[index]
    expect(item).toBeDefined()
    return item as T
}

export const getStoredJson = (key: string) => {
    const value = localStorage.getItem(key)
    expect(value).not.toBeNull()
    return JSON.parse(value ?? 'null') as unknown
}
