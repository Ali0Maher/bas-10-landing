import { createTransport, SendMailOptions } from 'nodemailer'
import { env } from '@bas10/env'

export const sendEmail = (
    props: Pick<SendMailOptions, 'to' | 'html' | 'subject'>
) => {
    const transporter = createTransport({
        host: env.SMTP_HOST,
        port: env.SMTP_PORT,
        auth: {
            user: env.SMTP_USERNAME,
            pass: env.SMTP_PASSWORD,
        },
        tls: {
            rejectUnauthorized: false
        },
    })

    return transporter.sendMail({
        from: env.NEXT_PUBLIC_SMTP_FROM,
        ...props,
    })
}
