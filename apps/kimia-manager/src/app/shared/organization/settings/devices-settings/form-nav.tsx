'use client';

import {useEffect} from 'react';
import {Link} from 'react-scroll';
import {usePathname} from 'next/navigation';
import cn from '@core/utils/class-names';
import {useTranslations} from 'next-intl';
import SimpleBar from "@core/ui/simplebar";

export const formParts = {
        webcam: 'webcam',
        nfc: 'nfc',
    }

export const menuItems = [
    {
        label: 'webcam.title',
        value: formParts.webcam,
    },
    {
        label: 'nfcReader.title',
        value: formParts.nfc,
    },
];

interface FormNavProps {
    className?: string;
}

export default function FormNav({ className }: FormNavProps) {
    const t = useTranslations('organization.settings.devices');
    return (
        <div
            className={cn(
                'sticky top-[136px] z-20 border-b border-gray-300 bg-white py-0 font-medium text-gray-500 @2xl:top-[72px] dark:bg-gray-50 2xl:top-20',
                className
            )}
        >
            <SimpleBar>
                <div className="inline-grid grid-flow-col gap-5 md:gap-7 lg:gap-10">
                    {menuItems.map((tab, idx) => (
                        <Link
                            key={tab.value}
                            to={tab.value}
                            spy={true}
                            hashSpy={true}
                            smooth={true}
                            offset={idx === 0 ? -250 : -150}
                            duration={500}
                            className="relative cursor-pointer whitespace-nowrap py-4 hover:text-gray-1000"
                            activeClass="active before:absolute before:bottom-0 before:left-0 before:z-[1] before:h-0.5 before:w-full before:bg-gray-1000 font-semibold text-gray-1000"
                        >
                            {t(tab.label)}
                        </Link>
                    ))}
                </div>
            </SimpleBar>
        </div>
    );
}