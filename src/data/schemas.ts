import { z } from 'zod'

export const assessmentItemSchema = z.object({
    id: z.uuid(),
    minText: z.string(),
    maxText: z.string()
})

export const assessmentSchema = z.object({
    name: z.string(),
    items: z.array(assessmentItemSchema)
})

export const assessmentsSchema = z.tuple([
    assessmentSchema,
    assessmentSchema
])

export const languageSchema = z.object({
    isRtl: z.boolean()
}).catchall(z.string())

export const translationsSchema = z.record(z.string(), languageSchema)

export const settingsSchema = z.object({
    uiLanguage: z.string().optional(),
    activeResultSetId: z.uuid().nullable().optional()
})

export const resultSetSchema = z.object({
    id: z.uuid(),
    name: z.string(),
    color: z.string().regex(
        /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/
    ),
    scores: z.record(z.uuid(), z.number().int())
})

export const resultSetsSchema = z.array(resultSetSchema)
