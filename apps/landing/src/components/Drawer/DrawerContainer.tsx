import { usePathname } from 'next/navigation'
import { useDrawer } from './useDrawer'
import { useEffect } from 'react'
import { Drawer } from './Drawer'

export const DrawerContainer = () => {
    const pathname = usePathname()
    const {
        isOpen,
        children,
        placement,
        customSize,
        closeDrawer,
    } = useDrawer()

    useEffect(() => {
        closeDrawer()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pathname])

    return (
        <Drawer
            isOpen={isOpen}
            onClose={closeDrawer}
            placement={placement}
            customSize={customSize}
            overlayClassName="dark:bg-opacity-40 dark:backdrop-blur-md"
            containerClassName="dark:bg-gray-100 bg-white"
            className="z-[9999]"
        >
            {children}
        </Drawer>
    )
}
