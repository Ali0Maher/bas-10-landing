import { Text } from 'rizzui'

export const SoonBadge = () => {
    return (
        <div className="flex grow md:justify-between justify-center bg-[#00C1A1] py-3 md:px-32 px-16">
            <Text className="text-white font-light text-sm">قريبًا | Coming Soon</Text>
            <Text className="hidden md:block text-white font-light text-sm">قريبًا | Coming Soon</Text>
            <Text className="hidden md:block text-white font-light text-sm">قريبًا | Coming Soon</Text>
        </div>
    )
}
