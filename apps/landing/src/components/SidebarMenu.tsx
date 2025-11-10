import { Link } from 'react-scroll'
import { cn } from 'rizzui'
import { useDrawer } from './Drawer'

export type MenuItem = {
    id: string
    name: string
    href: string
}

type Props = {
    className?: string
}

export const SidebarMenu = ({ className }: Props) => {
    const { closeDrawer } = useDrawer()

    const menuItems: MenuItem[] = [
        {
            id: 'why-section',
            href: '/',
            name: 'لماذا بستن؟',
        },
        {
            id: 'customer-section',
            href: '/',
            name: 'الباذر',
        },
        {
            id: 'consultant-section',
            href: '/',
            name: 'البستاني',
        },
        {
            id: 'goal-section',
            href: '/',
            name: 'هدفنا',
        },
        {
            id: 'contact-us-section',
            href: '/',
            name: 'تواصل معنا',
        },
    ]

    return (
        <ul className={cn('relative font-alexandria', className)}>
            {menuItems.map((item) => (
                <li
                    key={item.id}
                    className={cn(
                        'relative nav-link list-none cursor-pointer px-4 py-2 text-[#8E918F] hover:text-[#00C1A1]',
                    )}
                >
                    <Link
                        to={item.id}
                        spy={true}
                        smooth={true}
                        offset={-75}
                        className="text-base"
                        onClick={() => closeDrawer()}
                    >
                        {item.name}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
