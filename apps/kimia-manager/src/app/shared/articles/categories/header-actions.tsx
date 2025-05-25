'use client';

import {routes} from '@core/config/routes';
import {Button} from 'rizzui';
import {PiPlusBold, PiUploadSimpleBold} from 'react-icons/pi';
import {useRouter} from '@/i18n/routing';
import {useTranslations} from 'next-intl';
import {useModal} from "@shared/modal-views/use-modal";
import dynamic from "next/dynamic";

const CreateCategoryModal = dynamic(
    () => import('@/app/shared/articles/categories/create-category-modal'),
    {ssr: false}
);

interface HeaderActionsProps {
    create?: boolean;
    upload?: boolean;
    modal?: boolean;
    onCreateSuccess?: () => void;
}

export default function HeaderActions(
    {
        create = false,
        upload = false,
        modal = true,
        onCreateSuccess,
    }: HeaderActionsProps) {
    const router = useRouter();
    const t = useTranslations('common');
    const {openModal} = useModal();

    const handleCreate = () => {
        if (modal) {
            openModal({
                view: <CreateCategoryModal onSuccess={onCreateSuccess}/>,
                customSize: '600px',
            });
        } else {
            router.push(routes.articles.categories.create);
        }
    };

    return (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row @lg:mt-0">
            {create && (
                <Button
                    className="w-full @lg:w-auto"
                    onClick={handleCreate}
                >
                    <PiPlusBold className="me-1.5 h-[17px] w-[17px]"/>
                    {t('button-add-new')}
                </Button>
            )}
            {upload && (
                <Button
                    variant="outline"
                    className="w-full @lg:w-auto"
                    onClick={() => router.push(routes.articles.categories.upload)}
                >
                    <PiUploadSimpleBold className="me-1.5 h-[17px] w-[17px]"/>
                    {t('button-import')}
                </Button>
            )}
        </div>
    );
}