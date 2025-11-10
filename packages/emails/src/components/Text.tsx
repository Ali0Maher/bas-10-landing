import { MjmlText, IMjmlTextProps } from '@faire/mjml-react'
import { leadingRelaxed, textBase } from '../theme'

export const Text = (props: IMjmlTextProps) => (
    <MjmlText
        padding="0"
        fontSize={textBase}
        lineHeight={leadingRelaxed}
        cssClass="paragraph"
        align="right"
        {...props}
    >
        {props.children}
    </MjmlText>
)
