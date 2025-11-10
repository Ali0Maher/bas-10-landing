import Image from 'next/image'
import { Text } from 'rizzui'

export const Footer = () => (
    <footer className="px-20 py-12 md:px-44 bg-[#F9FBF8]">
        <div className="flex justify-center">
            <Image
                src="/images/bas10-logo.png"
                alt="Bas10"
                width={75}
                height={75}
            />
        </div>

        <div className="container border-t border-[#e4e7ec] mt-12 pt-[32px]">
            <Text className="md:text-base text-sm text-[#667084]">كل الحقوق محفوظة لبستن. © 2024</Text>
        </div>
    </footer>
)
