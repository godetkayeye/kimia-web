'use client';

import {routes} from '@core/config/routes';
import {Button} from 'rizzui';
import {PiPlusBold, PiUploadSimpleBold} from 'react-icons/pi';
import {useRouter} from '@/i18n/routing';
import {useTranslations} from 'next-intl';

interface HeaderActionsProps {
    create?: boolean;
    upload?: boolean;
}

export default function HeaderActions(
    {
        create = false,
        upload = false,
    }: HeaderActionsProps) {
    const router = useRouter();
    const t = useTranslations('common');

    return (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row @lg:mt-0">
            {create && (
                <Button
                    className="w-full @lg:w-auto"
                    onClick={() => router.push(routes.articles.create)}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    {t('button-add-new')}
                </Button>
            )}
            {upload && (
                <Button
                    variant="outline"
                    className="w-full @lg:w-auto"
                    onClick={() => router.push(routes.articles.upload)}
                >
                    <PiUploadSimpleBold className="me-1.5 h-[17px] w-[17px]"/>
                    {t('button-import')}
                </Button>
            )}
        </div>
    );
}