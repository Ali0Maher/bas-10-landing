import { atom, useAtomValue, useSetAtom } from 'jotai'
import type { ReactNode } from 'react'

export type DrawerPlacements = 'left' | 'right' | 'top' | 'bottom'

export type DrawerType = {
    children: ReactNode
    isOpen: boolean
    placement?: DrawerPlacements
    customSize?: number
}

const drawerAtom = atom<DrawerType>({
    isOpen: false,
    children: null,
    placement: 'right',
    customSize: 320
})

export const useDrawer = () => {
    const state = useAtomValue(drawerAtom)
    const setState = useSetAtom(drawerAtom)

    const openDrawer = ({
        children,
        placement,
        customSize
    }: Pick<DrawerType, 'children' | 'placement' | 'customSize'>) => {
        setState({
            ...state,
            isOpen: true,
            children,
            placement,
            customSize
        })
    }

    const closeDrawer = () => {
        setState({
            ...state,
            isOpen: false,
        })
    }

    return {
        ...state,
        openDrawer,
        closeDrawer,
    }
}
