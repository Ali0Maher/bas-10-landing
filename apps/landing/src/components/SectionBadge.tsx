import Image from 'next/image'
import { Badge, Text } from 'rizzui'

export const SectionBadge = () => (
    <span className="bg-[#F9FBF8] p-2 pl-3 rounded-full flex flex-row items-center gap-2">
        <Badge className="bg-[#F4F6F3] text-white text-sm font-light">
            <Image
                src="/images/badge-icon.png"
                alt="BAS10"
                height={26}
                width={56}
            />
        </Badge>
        <Text className="text-sm">ماذا يمكنك أن تنمي في 10 دقائق؟</Text>
    </span>
)
