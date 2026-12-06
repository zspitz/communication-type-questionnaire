import { describe, expect, it } from 'vitest'
import { assessmentsSchema, translationsSchema } from './schemas'

const validAssessments = [
    {
        name: 'Assessment 1',
        items: [
            {
                id: 'f3dbdc30-f2a4-4d02-b61d-74c37ea25bbc',
                minText: 'Low',
                maxText: 'High'
            }
        ]
    },
    {
        name: 'Assessment 2',
        items: [
            {
                id: 'a3dbdc30-f2a4-4d02-b61d-74c37ea25bbc',
                minText: 'Low',
                maxText: 'High'
            }
        ]
    }
]

describe('assessmentsSchema', () => {
    it('accepts two valid assessments', () => {
        expect(assessmentsSchema.safeParse(validAssessments).success)
            .toBe(true)
    })

    it('rejects an incorrect number of assessments', () => {
        expect(assessmentsSchema.safeParse(validAssessments.slice(0, 1)).success)
            .toBe(false)
    })

    it('rejects an invalid item ID', () => {
        const invalid = [
            {
                name: 'Assessment 1',
                items: [
                    {
                        id: 'not-a-uuid',
                        minText: 'Low',
                        maxText: 'High'
                    }
                ]
            },
            validAssessments[1]
        ]

        expect(assessmentsSchema.safeParse(invalid).success)
            .toBe(false)
    })
})

describe('translationsSchema', () => {
    it('accepts language metadata and arbitrary string translations', () => {
        const translations = {
            he: {
                isRtl: true
            },
            en: {
                isRtl: false,
                'משימתי': 'Task-oriented'
            }
        }

        expect(translationsSchema.safeParse(translations).success)
            .toBe(true)
    })

    it('rejects non-string translation values', () => {
        const translations = {
            en: {
                isRtl: false,
                'משימתי': 42
            }
        }

        expect(translationsSchema.safeParse(translations).success)
            .toBe(false)
    })
})
