'use client';

import {routes} from '@core/config/routes';
import {Button} from 'rizzui';
import {PiPlusBold, PiUploadSimpleBold} from 'react-icons/pi';
import {useRouter} from '@/i18n/routing';
import {useTranslations} from 'next-intl';

interface HeaderActionsProps {
    create?: boolean;
}

export default function HeaderActions(
    {
        create = false,
    }: HeaderActionsProps) {
    const router = useRouter();
    const t = useTranslations('card');

    return (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row @lg:mt-0">
            {create && (
                <Button
                    className="w-full @lg:w-auto"
                    onClick={() => router.push(routes.cards.create)}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    {t('actions.create')}
                </Button>
            )}
        </div>
    );
}