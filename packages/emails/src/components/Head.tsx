import { ReactElement } from 'react'
import {
    MjmlHead,
    MjmlFont,
    MjmlAttributes,
    MjmlAll,
    MjmlStyle,
    MjmlRaw,
} from '@faire/mjml-react'
import { black, grayDark } from '../theme'

type HeadProps = { children?: ReactElement }

export const Head = ({ children }: HeadProps) => (
    <MjmlHead>
        <>
            <MjmlRaw>
                <meta name="color-scheme" content="light" />
                <meta name="supported-color-schemes" content="light" />
            </MjmlRaw>
            <MjmlFont
                name="Alexandria"
                href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;700"
            />
            <MjmlStyle>{`
        strong {
          font-weight: 700;
        }
        .smooth {
          -webkit-font-smoothing: antialiased;
        }
        .paragraph a {
          color: ${black} !important;
        }
        .li {
          text-indent: -18px;
          margin-left: 24px;
          display: inline-block;
        }
        .footer a {
          text-decoration: none !important;
          color: ${grayDark} !important;
        }
        .dark-mode {
          display: none;
        }
        @media (min-width:480px) {
          td.hero {
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
        }
        body {
              direction: rtl;
              background-color: #FAF9F9;
        }
      `}</MjmlStyle>
            <MjmlAttributes>
                <MjmlAll
                    font-family='"Alexandria", sans-serif'
                    font-weight="400"
                />
            </MjmlAttributes>
            {children}
        </>
    </MjmlHead>
)
