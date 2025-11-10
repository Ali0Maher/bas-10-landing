import { cn } from 'rizzui'
import Link from 'next/link'
import Image from 'next/image'
import { SidebarMenu } from './SidebarMenu'

export const DrawerSidebar = ({ className }: { className?: string }) => (
    <aside
        className={cn(
            'fixed bottom-0 start-0 z-50 h-full w-[270px] border-e-2 border-gray-100 dark:bg-gray-100/50 2xl:w-72 font-alexandria',
            className
        )}
    >
        <div className="sticky top-0 z-40 bg-gray-0/10 px-6 pb-5 pt-5 dark:bg-gray-100/5 2xl:px-8 2xl:pt-6">
            <Link
                href={'/'}
                aria-label="Site Logo"
                className="text-gray-800 hover:text-gray-900 max-w-[155px]"
            >
                <Image
                    src="/images/logo.svg"
                    alt="Logo"
                    height={40}
                    width={40}
                />
            </Link>
        </div>

        <SidebarMenu className="space-y-3 px-5" />
    </aside>
)
