import { assessments, translations } from './index'
import { resultSetsSchema, settingsSchema } from './schemas'
import { repairResultSetScores } from '../domain/repair'
import type { AppSettings, ResultSet } from '../domain/types'

const SETTINGS_KEY = 'communication-type-questionnaire.settings'
const RESULT_SETS_KEY = 'communication-type-questionnaire.results'

const readJson = (key: string) => {
    const value = localStorage.getItem(key)
    if (value === null) { return null }
    try {
        return JSON.parse(value) as unknown
    } catch (error) {
        console.error(`Invalid JSON in localStorage entry "${key}"`, error)
        return null
    }
}

const readResultSets = () => {
    const value = readJson(RESULT_SETS_KEY)
    if (value === null) { return [] }
    const result = resultSetsSchema.safeParse(value)
    if (!result.success) {
        console.error('Invalid persisted result sets:', result.error)
        return []
    }

    const itemIds = assessments.flatMap(assessment => assessment.items.map(item => item.id))
    return result.data.map(resultSet => repairResultSetScores(resultSet, itemIds))
}

const readSettings = (resultSets: ResultSet[]): AppSettings => {
    const value = readJson(SETTINGS_KEY)
    const result = settingsSchema.safeParse(value ?? {})

    if (!result.success) {
        console.error('Invalid persisted settings:', result.error)
    }

    const settings = result.success ? result.data : {}

    const uiLanguage =
        settings.uiLanguage && Object.hasOwn(translations, settings.uiLanguage)
            ? settings.uiLanguage
            : 'he'

    const activeResultSetId =
        resultSets.find(rs => rs.id === settings.activeResultSetId)?.id ??
        resultSets[0]?.id ??
        null

    return { uiLanguage, activeResultSetId }
}

export const loadPersistedData = () => {
    const resultSets = readResultSets()
    const settings = readSettings(resultSets)

    // Persist normalized settings, including defaults.
    saveSettings(settings)

    return { settings, resultSets }
}

export const saveSettings = (settings: AppSettings) =>
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))

export const saveResultSets = (resultSets: ResultSet[]) =>
    localStorage.setItem(RESULT_SETS_KEY, JSON.stringify(resultSets))
