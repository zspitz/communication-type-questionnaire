export type ItemId = string
export type ResultSetId = string

export type Score = 1 | 2 | 3 | 4 | 5 | 6

export const DEFAULT_SCORE: Score = 3
export const MIN_SCORE: Score = 1
export const MAX_SCORE: Score = 6

export type AssessmentItem = {
    id: ItemId
    minText: string
    maxText: string
}

export type Assessment = {
    name: string
    items: AssessmentItem[]
}

// Exactly two assessments: first is X, second is Y.
export type Assessments = [Assessment, Assessment]

export type Quadrant =
    | 'תומך'
    | 'יזם'
    | 'אנליטי'
    | 'משימתי'

export type ResultSet = {
    id: ResultSetId
    name: string
    color: string
    scores: Record<ItemId, Score>
}

export type AppSettings = {
    uiLanguage: string
    activeResultSetId: ResultSetId | null
}
