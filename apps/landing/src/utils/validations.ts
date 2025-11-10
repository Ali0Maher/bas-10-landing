import { z } from 'zod'

export const contactFormSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
    subject: z.string().min(1),
    message: z.string().min(1),
})

export const customerFormSchema = z.object({
    email: z.string().email(),
})

export const consultantFormSchema = z.object({
    email: z.string().email(),
    name: z.string().min(1),
    categories: z.array(z.string()).min(1),
    specialities: z.string().min(1),
    phone: z.string().min(1),
    linkedin: z.string().min(1),
    interest: z.object({
        label: z.string(),
        value: z.number()
    }),
})

export type ContactForm = z.infer<typeof contactFormSchema>
export type CustomerForm = z.infer<typeof customerFormSchema>
export type ConsultantForm = z.infer<typeof consultantFormSchema>
