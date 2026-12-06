import { z } from 'zod'
import assessmentsJson from './assessments.json'
import translationsJson from './translations.json'
import { assessmentsSchema, translationsSchema } from './schemas'

const assessmentsResult = assessmentsSchema.safeParse(assessmentsJson)
if (!assessmentsResult.success) {
    throw new Error(
        `Invalid bundled assessments.json:\n${z.prettifyError(assessmentsResult.error)}`
    )
}

const translationsResult = translationsSchema.safeParse(translationsJson)
if (!translationsResult.success) {
    throw new Error(
        `Invalid bundled translations.json:\n${z.prettifyError(translationsResult.error)}`
    )
}

export const assessments = assessmentsResult.data
export const translations = translationsResult.data
