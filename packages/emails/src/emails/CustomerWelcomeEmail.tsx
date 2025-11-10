import React, { ComponentProps } from 'react'
import { Mjml, MjmlBody, MjmlColumn, MjmlSection, MjmlSpacer } from '@faire/mjml-react'
import { Head, Text } from '../components'
import { SendMailOptions } from 'nodemailer'
import { sendEmail } from '../sendEmail'
import { render } from '@faire/mjml-react/utils/render'

type Props = {
    name: string
}

export const CustomerWelcomeEmail = ({ name }: Props) => (
    <Mjml>
        <Head />
        <MjmlBody width={600}>
            <MjmlSection cssClass="smooth">
                <MjmlColumn
                    backgroundColor="white"
                    borderRadius="12px"
                    padding="24px"
                >
                    <Text>مرحباً، {name}</Text>
                    <Text padding="24px 0 0">
                        شكرًا لك على تسجيل اهتمامك في بستن. نحن هنا لمساعدتك على النمو والتعلم من خلال ربطك بأفضل الخبراء في مجالك.
                    </Text>
                    <Text padding="24px 0 0">
                        قريبًا بإذن الله ستتلقى المزيد من المعلومات حول كيفية البدء في رحلتك.
                    </Text>
                    <MjmlSpacer />
                    <Text padding="24px 0 0">
                        تحياتنا,
                        <br />- فريق عمل بستن.
                    </Text>
                </MjmlColumn>
            </MjmlSection>
        </MjmlBody>
    </Mjml>
)

export const sendCustomerWelcomeEmail = ({
    to,
    ...props
}: Pick<SendMailOptions, 'to'> & ComponentProps<typeof CustomerWelcomeEmail>) =>
    sendEmail({
        to,
        subject: 'مرحبًا بك في مجتمع بستن!',
        html: render(<CustomerWelcomeEmail {...props} />).html,
    })
