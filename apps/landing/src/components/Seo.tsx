import { useTranslate } from '@tolgee/react'
import Head from 'next/head'

const getOrigin = () => {
    if (typeof window !== 'undefined') {
        return window.location.origin
    }

    return ''
}

export const Seo = ({
    title,
    description = 'منصة مبتكرة تهدف إلى ربط الخبراء في مختلف المجالات بالمستخدمين الذين يبحثون عن نصائح وحلول سريعة وفورية وفعّالة عبر جلسات فيديو أو صوت مدتها 10 دقائق.',
    imagePreviewUrl = `${getOrigin()}/images/og.png`,
}: {
    title: string
    description?: string
    currentUrl?: string
    imagePreviewUrl?: string
}) => {
    const { t } = useTranslate()
    const formattedTitle = t('meta.formatted_title', `{title} | بستن`, { title })

    return (
        <Head>
            <title>{formattedTitle}</title>
            <meta name="title" content={title} />
            <meta property="og:title" content={title} />
            <meta property="twitter:title" content={title} />

            <meta name="description" content={description} />
            <meta property="twitter:description" content={description} />
            <meta property="og:description" content={description} />

            <meta property="og:image" content={imagePreviewUrl} />
            <meta property="twitter:image" content={imagePreviewUrl} />

            <meta property="og:type" content="website" />
            <meta property="twitter:card" content="summary_large_image" />
        </Head>
    )
}
