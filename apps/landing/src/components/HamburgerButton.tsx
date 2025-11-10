import { DrawerPlacements, DrawerType, useDrawer } from './Drawer'
import { ActionIcon, cn } from 'rizzui'

type Props = {
    children: DrawerType['children']
    placement?: DrawerPlacements
    customSize?: DrawerType['customSize']
    className?: string
}

export const HamburgerButton = ({
    children,
    placement = 'left',
    customSize = 320,
    className
}: Props) => {
    const { openDrawer } = useDrawer()

    return (
        <ActionIcon
            aria-label="Open Sidebar Menu"
            variant="text"
            className={cn('me-3 h-auto w-auto p-0 sm:me-4 block md:hidden', className)}
            onClick={() =>
                openDrawer({
                    children,
                    placement,
                    customSize,
                })
            }
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-6 w-6 rotate-180"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12H12m-8.25 5.25h16.5"
                />
            </svg>
        </ActionIcon>
    )
}
