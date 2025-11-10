import { PropsWithChildren, ReactNode } from 'react'
import { cn, Text, Title } from 'rizzui'

export type FeatureBoxProps = {
    children?: ReactNode,
    description?: string
    icon?: ReactNode
    afterIcon?: ReactNode
    title?: ReactNode | string
    className?: string
    titleClassName?: string
    textClassName?: string
    iconClassName?: string
    afterIconClassName?: string
    wrapperClassName?: string
}

const Container = ({ className, children }: PropsWithChildren<{ className: string }>) => (
    <div className={cn('grid', className)}>
        {children}
    </div>
)

export const FeatureBox = ({
    children,
    icon,
    afterIcon,
    description,
    title,
    className,
    titleClassName,
    textClassName,
    iconClassName,
    afterIconClassName,
    wrapperClassName,
}: FeatureBoxProps) => (
    <div className={cn('bg-white rounded-3xl flex flex-col items-center', className)}>
        {(icon || afterIcon || title) && (
            <div className={cn('mb-8 md:md-16', wrapperClassName)}>
                <div className={iconClassName}>{icon}</div>
                {title && (typeof title === 'string' ? (
                    <Title className={cn(titleClassName)}>{title}</Title>
                ) : (
                    <>{title}</>
                ))}
                <div className={afterIconClassName}>{afterIcon}</div>
            </div>
        )}
        {description && (<Text className={cn('text-center', textClassName)}>{description}</Text>)}
        {children}
    </div>
)

FeatureBox.Container = Container
