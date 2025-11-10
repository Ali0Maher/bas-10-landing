import { Badge, cn } from 'rizzui'
import { AccountType } from './type'

export type AccountSwitcherProps = {
    type: AccountType
    onSwitch: (type: AccountType) => void
    className?: string
}

export const AccountSwitcher = ({ type, onSwitch, className }: AccountSwitcherProps) => {
    return (
        <div className={cn(
            'bg-[#F4F6F3] rounded-full [border:none] p-[16px] md:max-w-[50%] max-w-[80%] m-auto',
            className,
        )}>
            <div className="flex flex-row justify-center gap-[8px]">
                <Badge
                    onClick={() => onSwitch('consultant')}
                    className={cn(
                        'md:text-lg text-base px-5 py-3 font-normal cursor-pointer grow',
                        type === 'consultant'
                            ? 'bg-[#00C1A1] text-white'
                            : 'bg-[#f9f4f9] text-[#00C1A1]'
                    )}
                >
                    بستاني
                </Badge>

                <Badge
                    onClick={() => onSwitch('customer')}
                    className={cn(
                        'md:text-lg text-base px-6 py-3 font-normal cursor-pointer grow',
                        type === 'customer'
                            ? 'bg-[#9966FF] text-white'
                            : 'bg-[#f9f4f9] text-[#9966FF]'
                    )}
                >
                    باذر
                </Badge>
            </div>
        </div>
    )
}
