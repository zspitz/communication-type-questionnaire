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
