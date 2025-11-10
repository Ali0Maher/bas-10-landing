import { createEnv } from '@t3-oss/env-nextjs'
import { z } from 'zod'
import { getRuntimeVariable } from './getRuntimeVariable'

declare const window: {
    __ENV?: any
}

const boolean = z.enum(['true', 'false']).transform((value) => value === 'true')

const baseEnv = {
    server: {
        NODE_ENV: z
            .enum(['development', 'staging', 'production', 'test'])
            .optional(),
        DEBUG: boolean.optional().default('false'),
    },
    client: {},
    runtimeEnv: {}
}

const smtpEnv = {
    server: {
        SMTP_USERNAME: z.string().min(1).optional(),
        SMTP_PASSWORD: z.string().min(1).optional(),
        SMTP_HOST: z.string().min(1).optional(),
        SMTP_PORT: z.coerce.number().optional().default(25),
        SMTP_AUTH_DISABLED: boolean.optional().default('false'),
        SMTP_SECURE: boolean.optional().default('false'),
    },
    client: {
        NEXT_PUBLIC_SMTP_FROM: z.string().min(1).optional(),
    },
    runtimeEnv: {
        NEXT_PUBLIC_SMTP_FROM: getRuntimeVariable('NEXT_PUBLIC_SMTP_FROM'),
    },
}

const tolgeeEnv = {
    client: {
        NEXT_PUBLIC_TOLGEE_API_KEY: z.string().min(1).optional(),
        NEXT_PUBLIC_TOLGEE_API_URL: z
            .string()
            .url()
            .optional()
            .default('https://tolgee.server.baptistearno.com"'),
    },
    runtimeEnv: {
        NEXT_PUBLIC_TOLGEE_API_KEY: getRuntimeVariable(
            'NEXT_PUBLIC_TOLGEE_API_KEY'
        ),
        NEXT_PUBLIC_TOLGEE_API_URL: getRuntimeVariable(
            'NEXT_PUBLIC_TOLGEE_API_URL',
            'https://tolgee.server.baptistearno.com'
        ),
    },
}

const airtableEnv = {
    server: {
        AIRTABLE_API_KEY: z.string().optional(),
        AIRTABLE_BASE_ID: z.string().optional(),
    },
}

export const env = createEnv({
    server: {
        ...baseEnv.server,
        ...smtpEnv.server,
        ...airtableEnv.server,
    },
    client: {
        ...baseEnv.client,
        ...smtpEnv.client,
        ...tolgeeEnv.client,
    },
    experimental__runtimeEnv: {
        ...baseEnv.runtimeEnv,
        ...smtpEnv.runtimeEnv,
        ...tolgeeEnv.runtimeEnv,
    },
    skipValidation:
        process.env.SKIP_ENV_CHECK === 'true' ||
        (typeof window !== 'undefined' && window.__ENV === undefined),
    onValidationError(error) {
        console.error(
            '❌ Invalid environment variables:',
            error.flatten().fieldErrors
        )
        throw new Error(
            `Invalid environment variables: ${JSON.stringify(
                error.flatten().fieldErrors
            )}`
        )
    },
    onInvalidAccess: (variable: string) => {
        throw new Error(
            `❌ Attempted to access a server-side environment variable on the client: ${variable}`
        )
    },
})
