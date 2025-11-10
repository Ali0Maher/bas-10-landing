import { AppProps } from 'next/app'
import { useRouter } from 'next/router'
import { TolgeeProvider, useTolgeeSSR } from '@tolgee/react'
import { tolgee } from '@/helpers/tolgee'
import { useRouterProgressBar } from '@/helpers/routerProgressBar'
import '@/assets/styles/global.css'
import '@/assets/styles/custom.css'
import { DrawerContainer } from '@/components/Drawer'
import { Toaster } from 'react-hot-toast'
import { alexandria } from '@/helpers/fonts'

const App = ({ Component, pageProps }: AppProps) => {
    const router = useRouter()
    const ssrTolgee = useTolgeeSSR(tolgee, router.locale)

    useRouterProgressBar()

    return (
        <TolgeeProvider tolgee={ssrTolgee}>
            <div className={alexandria.variable}>
                <Toaster position="top-left" />
                <Component {...pageProps} />
                <DrawerContainer />
            </div>
        </TolgeeProvider>
    )
}

export default App
