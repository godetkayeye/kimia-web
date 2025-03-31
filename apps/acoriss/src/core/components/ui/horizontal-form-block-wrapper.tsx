import { Title, Text } from 'rizzui';
import cn from '@/utils/class-names';

interface HorizontalFormBlockWrapperProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    className?: string;
}

export default function HorizontalFormBlockWrapper({
    title,
    description,
    children,
    className,
}: HorizontalFormBlockWrapperProps) {
    return (
        <div
            className={cn(
                'mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:grid-cols-12 @3xl:gap-10',
                className
            )}
        >
            <div className="@2xl:col-span-4">
                <Title as="h4" className="text-base font-medium">
                    {title}
                </Title>
                {description && (
                    <Text className="mt-1 text-sm text-gray-500">{description}</Text>
                )}
            </div>
            <div className="pt-7 @2xl:col-span-8 @2xl:pt-0">
                <div className="grid gap-4">{children}</div>
            </div>
        </div>
    );
}