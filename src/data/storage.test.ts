import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { assessments } from './index'
import { loadPersistedData, saveResultSets, saveSettings } from './storage'
import { DEFAULT_SCORE } from '../domain/types'
import type { ResultSet } from '../domain/types'
import { getArrayItem, getStoredJson } from '../test/util'

const SETTINGS_KEY = 'communication-type-questionnaire.settings'
const RESULT_SETS_KEY = 'communication-type-questionnaire.results'

const resultSetId = '00000000-0000-4000-8000-000000000001'
const itemIds = assessments.flatMap(
    assessment => assessment.items.map(item => item.id)
)

const createResultSet = (scores: ResultSet['scores'] = {}) => ({
    id: resultSetId,
    name: 'Test',
    color: '#123456',
    scores
})

describe('storage', () => {
    beforeEach(() => {
        localStorage.clear()
        vi.spyOn(console, 'error').mockImplementation(() => { /* empty */ })
    })

    afterEach(() => {
        vi.restoreAllMocks()
    })

    it('initializes defaults when storage is empty', () => {
        const { settings, resultSets } = loadPersistedData()

        expect(settings).toEqual({
            uiLanguage: 'he',
            activeResultSetId: null
        })
        expect(resultSets).toEqual([])
        expect(getStoredJson(SETTINGS_KEY)).toEqual(settings)
    })

    it('normalizes unsupported languages and invalid active result-set IDs', () => {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({
            uiLanguage: 'unsupported',
            activeResultSetId: '00000000-0000-4000-8000-000000000002'
        }))
        localStorage.setItem(
            RESULT_SETS_KEY,
            JSON.stringify([createResultSet()])
        )

        const { settings } = loadPersistedData()
        expect(settings).toEqual({
            uiLanguage: 'he',
            activeResultSetId: resultSetId
        })
        expect(getStoredJson(SETTINGS_KEY)).toEqual(settings)
    })

    it('repairs missing, invalid, and obsolete scores', () => {
        const [first, second, third] = [0, 1, 2].map(x => getArrayItem(itemIds, x)) as [string, string, string]

        localStorage.setItem(
            RESULT_SETS_KEY,
            JSON.stringify([{
                ...createResultSet(),
                scores: {
                    [first]: 5,
                    [second]: 0,
                    [third]: 7,
                    '00000000-0000-4000-8000-000000000099': 4
                }
            }])
        )

        const { resultSets } = loadPersistedData()
        const repairedScores = getArrayItem(resultSets, 0).scores

        expect(repairedScores[first]).toBe(5)
        expect(repairedScores[second]).toBe(DEFAULT_SCORE)
        expect(repairedScores[third]).toBe(DEFAULT_SCORE)
        expect(repairedScores[getArrayItem(itemIds, 3)]).toBe(DEFAULT_SCORE)
        expect(repairedScores).not.toHaveProperty(
            '00000000-0000-4000-8000-000000000099'
        )
    })

    it('handles malformed JSON without throwing', () => {
        localStorage.setItem(SETTINGS_KEY, '{invalid')
        localStorage.setItem(RESULT_SETS_KEY, '{invalid')

        expect(() => loadPersistedData()).not.toThrow()

        const { settings, resultSets } = loadPersistedData()
        expect(settings.uiLanguage).toBe('he')
        expect(resultSets).toEqual([])
    })

    it('saves settings and result sets, and reads them back', () => {
        const settings = {
            uiLanguage: 'he',
            activeResultSetId: resultSetId
        }
        const resultSets: ResultSet[] = [
            createResultSet(
                Object.fromEntries(
                    itemIds.map(id => [id, DEFAULT_SCORE] as const)
                )
            )
        ]

        saveSettings(settings)
        saveResultSets(resultSets)

        expect(getStoredJson(SETTINGS_KEY)).toEqual(settings)
        expect(getStoredJson(RESULT_SETS_KEY)).toEqual(resultSets)

        expect(loadPersistedData()).toEqual({ settings, resultSets })
    })

    it('rejects inherited property names as unsupported languages', () => {
        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify({ uiLanguage: 'toString' })
        )

        const { settings } = loadPersistedData()

        expect(settings.uiLanguage).toBe('he')
    })
})
