import {Title, Text} from 'rizzui';
import cn from '../../utils/class-names';

type WelcomeBannerTypes = {
    title: React.ReactNode;
    description?: string;
    media?: React.ReactElement;
    contentClassName?: string;
    className?: string;
};

export default function WelcomeBanner({
  title,
  description,
  media,
  children,
  contentClassName,
  className,
}: React.PropsWithChildren<WelcomeBannerTypes>) {
    return (
        <div
            className={cn(
                'relative flex flex-col md:flex-row items-center justify-between rounded-lg p-6 shadow-md',
                className
            )}
        >
            <div className={cn(contentClassName, "space-y-4")}>
                <Title as="h2" className="mb-2 text-2xl sm:mb-3 md:text-3xl">
                    {title}
                </Title>
                {description && (
                    <Text className="text-base leading-relaxed text-gray-100">
                        {description}
                    </Text>
                )}
                {children}
            </div>
            {media && <div>{media}</div>}
        </div>
    );
}
