import { DevTools, Tolgee } from '@tolgee/react'
import { FormatIcu } from '@tolgee/format-icu'
import ar from '../i18n/ar.json'
import { env } from '@bas10/env'

export const tolgee = Tolgee()
    .use(DevTools())
    .use(FormatIcu())
    .init({
        apiKey: env.NEXT_PUBLIC_TOLGEE_API_KEY,
        apiUrl: env.NEXT_PUBLIC_TOLGEE_API_URL,
        defaultLanguage: 'ar',
        availableLanguages: [
            'ar',
        ],
        fallbackLanguage: 'ar',
        staticData: {
            ar,
        },
    })
