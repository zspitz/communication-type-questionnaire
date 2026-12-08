import { DEFAULT_SCORE, MAX_SCORE, MIN_SCORE } from './types'
import type { ItemId, ResultSet, Score } from './types'

const isScore = (value: number): value is Score =>
    value >= MIN_SCORE && value <= MAX_SCORE

export const repairResultSetScores = (
    resultSet: Omit<ResultSet, 'scores'> & {
        scores: Record<ItemId, number>
    },
    itemIds: ItemId[]
) => {
    const scores: ResultSet['scores'] = {}

    for (const itemId of itemIds) {
        const score = resultSet.scores[itemId]
        scores[itemId] =
            score !== undefined && isScore(score)
                ? score
                : DEFAULT_SCORE
    }

    return { ...resultSet, scores }
}
