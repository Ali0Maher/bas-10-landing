import Image from 'next/image'
import Link from 'next/link'
import { HamburgerButton } from './HamburgerButton'
import { DrawerSidebar } from './DrawerSidebar'
import { SidebarMenu } from './SidebarMenu'
import { Button } from 'rizzui'
import { Link as ScrollLink } from 'react-scroll'

export const Header = () => (
    <nav className="flex flex-row flex-nowrap justify-between md:justify-start items-center navbar w-[90%] md:w-[70%] xl:w-[60%] bg-[#F9FBF8] shadow-sm rounded-full m-auto mt-3 py-3 pe-3 ps-4 gap-4">
        <Link className="[text-decoration:none] relative" href="/">
            <Image
                src="/images/logo.svg"
                alt="Logo"
                height={40}
                width={55}
            />
        </Link>

        <SidebarMenu className="hidden sm:flex justify-center grow" />

        <ScrollLink
            to="consultant-contact"
            spy={true}
            smooth={true}
            offset={-75}
        >
            <Button
                size="md"
                variant="solid"
                rounded="pill"
                className="bg-[#00c1a1] text-sm font-normal text-white hover:text-[#00c1a1] hover:border-[#00C1A1] py-6"
            >
                بستن معنا!
            </Button>
        </ScrollLink>

        <HamburgerButton placement="right" className="me-3">
            <DrawerSidebar className="static w-full 2xl:w-full" />
        </HamburgerButton>
    </nav>
)
