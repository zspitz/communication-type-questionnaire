import { DEFAULT_SCORE } from './types'
import type { Assessment, Assessments, ResultSet } from './types'

export const getAssessmentScore = (assessment: Assessment, resultSet: ResultSet) =>
    assessment.items.reduce(
        (total, item) => total + (resultSet.scores[item.id] ?? DEFAULT_SCORE),
        0
    )

export const getQuadrant = (assessments: Assessments, resultSet: ResultSet) => {
    const [x, y] = assessments

    const right = getAssessmentScore(x, resultSet) >= x.items.length * 3.5
    const upper = getAssessmentScore(y, resultSet) >= y.items.length * 3.5

    if (right && upper) { return 'משימתי' }
    if (!right && upper) { return 'אנליטי' }
    if (right && !upper) { return 'יזם' }
    return 'תומך'
}

export const getResultSetDisplayName = (assessments: Assessments, resultSet: ResultSet) =>
    `${resultSet.name} (${getQuadrant(assessments, resultSet)})`
