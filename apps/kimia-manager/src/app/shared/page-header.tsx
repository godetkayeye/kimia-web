'use client'

import { Button, Title } from 'rizzui'
import cn from '@core/utils/class-names'
import Breadcrumb from '@core/ui/breadcrumb'
import { useTranslations } from 'next-intl'
import { useAtom } from 'jotai'
import { useIsMounted } from '@core/hooks/use-is-mounted'
import { PiArrowLeft } from 'react-icons/pi'
import { useRouter } from 'next/navigation'
import { extraWidgetValue } from '@shared/extra-widget'

export type PageHeaderTypes = {
    title: string;
    breadcrumb: { name: string; href?: string }[];
    className?: string;
};

export default function PageHeader(
    {
        title,
        breadcrumb,
        children,
        className
    }: React.PropsWithChildren<PageHeaderTypes>) {

    const t = useTranslations()
    const [getExtraWidget, setExtraWidget] = useAtom(extraWidgetValue)
    const isMounted = useIsMounted()
    const router = useRouter()

    if (isMounted) {
        setExtraWidget(true)
    }

    return (
        <header className={cn('@container xs:-mt-2 md:mt-0 lg:mb-2', className)}>
            <div className="flex flex-col @lg:flex-row @lg:items-center @lg:justify-between">
                <div className={'flex gap-4'}>
                    <Button
                        variant="outline"
                        onClick={() => router.back()}
                    >
                        <PiArrowLeft className="h-4 w-4" />
                    </Button>
                    <Title
                        as="h2"
                        className="mt-1 text-[22px] lg:text-2xl 4xl:text-[26px]"
                    >
                        {t(title!)}
                    </Title>
                </div>

                {children}
            </div>
            {breadcrumb &&
                <Breadcrumb
                    separator=""
                    separatorVariant="circle"
                    className="flex-wrap mt-2"
                >
                    {breadcrumb.map((item) => (
                        <Breadcrumb.Item
                            key={item.name}
                            {...(item?.href && { href: item?.href })}
                        >
                            {t(item.name)}
                        </Breadcrumb.Item>
                    ))}
                </Breadcrumb>
            }
        </header>
    )
}
