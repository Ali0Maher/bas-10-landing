import React, { ComponentProps } from 'react'
import { Mjml, MjmlBody, MjmlColumn, MjmlSection, MjmlSpacer } from '@faire/mjml-react'
import { Head, Text } from '../components'
import { SendMailOptions } from 'nodemailer'
import { sendEmail } from '../sendEmail'
import { render } from '@faire/mjml-react/utils/render'

type Props = {
    name: string
}

export const ConsultantWelcomeEmail = ({ name }: Props) => (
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
                        نحن فخورون ومتحمسون باهتمامك للانضمام إلى مجتمعنا من الخبراء البستانيين كخبير في مجالك.
                    </Text>
                    <Text padding="24px 0 0">
                        نؤمن أن خبرتك ستحدث فرقًا كبيرًا في حياة الكثيرين.
                    </Text>
                    <Text padding="24px 0 0">
                        سنكون على تواصل قريبًا بإذن الله  لتزويدك بكل ما تحتاجه للبدء في تقديم الاستشارات والمساعدة ونقل المعرفة.
                    </Text>
                    <Text padding="24px 0 0">
                        إذا كان لديك أي أسئلة أو تحتاج إلى مساعدة، لا تتردد في التواصل معنا.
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

export const sendConsultantWelcomeEmail = ({
    to,
    ...props
}: Pick<SendMailOptions, 'to'> & ComponentProps<typeof ConsultantWelcomeEmail>) =>
    sendEmail({
        to,
        subject: 'شكرًا لاهتمامك بالبستنة معنا!',
        html: render(<ConsultantWelcomeEmail {...props} />).html,
    })
