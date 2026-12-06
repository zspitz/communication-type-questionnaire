import { describe, expect, it } from 'vitest'
import { getAssessmentScore, getQuadrant, getResultSetDisplayName } from './scoring'
import type { Assessments, Quadrant, ResultSet, Score } from './types'

const assessments: Assessments = [
    {
        name: 'X',
        items: [
            { id: 'x1', minText: '', maxText: '' },
            { id: 'x2', minText: '', maxText: '' }
        ]
    },
    {
        name: 'Y',
        items: [
            { id: 'y1', minText: '', maxText: '' },
            { id: 'y2', minText: '', maxText: '' }
        ]
    }
]

const createResultSet = (scores: ResultSet['scores']): ResultSet => ({
    id: 'test',
    name: 'Test',
    color: '#000000',
    scores
})

describe('getAssessmentScore', () => {
    it('sums the scores of an assessment', () => {
        const resultSet = createResultSet({
            x1: 2,
            x2: 5
        })

        expect(getAssessmentScore(assessments[0], resultSet)).toBe(7)
    })

    it('uses the default score for items without a recorded score', () => {
        const resultSet = createResultSet({
            x1: 5
        })

        expect(getAssessmentScore(assessments[0], resultSet)).toBe(8)
    })
})

describe('getQuadrant', () => {
    it.each([
        { x: [4, 4], y: [4, 4], expected: 'משימתי' },
        { x: [3, 3], y: [4, 4], expected: 'אנליטי' },
        { x: [4, 4], y: [3, 3], expected: 'יזם' },
        { x: [3, 3], y: [3, 3], expected: 'תומך' }
    ] satisfies {
        x: [Score, Score]
        y: [Score, Score]
        expected: Quadrant
    }[])('returns $expected', ({ x, y, expected }) => {
        const resultSet = createResultSet({
            x1: x[0],
            x2: x[1],
            y1: y[0],
            y2: y[1]
        })

        expect(getQuadrant(assessments, resultSet)).toBe(expected)
    })

    it('treats a score below the midpoint as low', () => {
        const resultSet = createResultSet({
            x1: 3,
            x2: 3,
            y1: 3,
            y2: 3
        })

        expect(getQuadrant(assessments, resultSet)).toBe('תומך')
    })

    it('treats a score exactly at the midpoint as high', () => {
        const resultSet = createResultSet({
            x1: 4,
            x2: 3,
            y1: 4,
            y2: 3
        })

        expect(getQuadrant(assessments, resultSet)).toBe('משימתי')
    })

    it('treats a score above the midpoint as high', () => {
        const resultSet = createResultSet({
            x1: 4,
            x2: 4,
            y1: 4,
            y2: 4
        })

        expect(getQuadrant(assessments, resultSet)).toBe('משימתי')
    })
})

describe('getResultSetDisplayName', () => {
    it('appends the calculated quadrant to the result-set name', () => {
        const resultSet = createResultSet({
            x1: 4,
            x2: 4,
            y1: 3,
            y2: 3
        })

        expect(getResultSetDisplayName(assessments, resultSet))
            .toBe('Test (יזם)')
    })
})
