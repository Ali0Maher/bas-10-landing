import { NextApiRequest, NextApiResponse } from 'next'
import { methodNotAllowed, notFound } from '@bas10/utils/api'
import { ConsultantForm, consultantFormSchema, ContactForm, contactFormSchema, CustomerForm, customerFormSchema } from '@/utils/validations'
import airtableClient from '@/helpers/airtable'
import { sendCustomerWelcomeEmail, sendConsultantWelcomeEmail } from '@bas10/emails'

const interestValues = {
    1: 'مهتم للانضمام كبستاني فور إطلاق المنصة',
    0: '⁠مهتم، ولكن قد انضم في فترة لاحقة من إطلاق المنصة'
}

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
    if (req.method === 'POST') {
        const type = req.query.type as string

        if (!type || !['form', 'customer', 'consultant'].includes(type))
            return notFound(res)

        const data = req.body

        try {
            switch (type) {
                case 'form':
                    await saveFormResponse(contactFormSchema.parse(data))
                    break
                case 'customer':
                    await saveCustomerResponse(customerFormSchema.parse(data))
                    await sendCustomerWelcomeEmail({
                        name: data.name,
                        to: data.email,
                    })
                    break
                case 'consultant':
                    await saveConsultantResponse(consultantFormSchema.parse(data))
                    await sendConsultantWelcomeEmail({
                        name: '',
                        to: data.email,
                    })
                    break
            }
        } catch (e) {
            console.error(e)
            // return badRequest(res)
        }

        return res.json({ message: 'success' })
    }
    methodNotAllowed(res)
}

const saveFormResponse = async (data: ContactForm) =>
    await airtableClient
        .table('Requests')
        .create({
            Email: data.email,
            Name: data.name,
            Subject: data.subject,
            Message: data.message,
        })

const saveCustomerResponse = async (data: CustomerForm) =>
    await airtableClient
        .table('Customers')
        .create({
            Email: data.email,
        })

const saveConsultantResponse = async (data: ConsultantForm) =>
    await airtableClient
        .table('Consultants')
        .create({
            Email: data.email,
            Name: data.name,
            Phone: data.phone,
            Categories: data.categories,
            Specialities: data.specialities,
            Linkedin: data.linkedin,
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            Interest: interestValues[data.interest.value] as string,
        })

export default handler
