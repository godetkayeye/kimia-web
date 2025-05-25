'use client';

import { Member } from "@core/types/member";
import {useLocale, useTranslations} from 'next-intl';
import {Title, Text, Button, Box} from 'rizzui';
import { PiPlusBold, PiDownloadSimpleBold } from 'react-icons/pi';
import { ContractTypeEnum } from '@core/types/member';
import {formatDay} from "react-calendar/dist/cjs/shared/dateFormatter";
import cn from "@core/utils/class-names";

export default function Contracts({ member }: { member?: Member }) {
    const t = useTranslations('member.contracts');
    const locale = useLocale();

    // TODO: Remplacer par les vrais contrats
    const contracts = [
        {
            id: 1,
            type: ContractTypeEnum.CDI,
            startDate: new Date('2023-01-01'),
            endDate: null,
            salary: '45000',
            status: 'active'
        },
        {
            id: 2,
            type: ContractTypeEnum.CDD,
            startDate: new Date('2022-01-01'),
            endDate: new Date('2022-12-31'),
            salary: '42000',
            status: 'terminated'
        }
    ];

    return (
        <div className="">
            <div className="flex justify-between items-center">
                <Title as="h3" className="text-lg font-semibold">
                    {t('title')}
                </Title>
                <Button variant="outline">
                    <PiPlusBold className="h-4 w-4 me-2" />
                    {t('add_contract')}
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {contracts.map((contract) => (
                    <Box key={contract.id} className="p-6">
                        <div className="flex justify-between items-start">
                            <div>
                                <Title as="h4" className="text-base font-semibold">
                                    {t(`contract_type.${contract.type}`)}
                                </Title>
                                <Text className="text-sm text-gray-500">
                                    {formatDay(locale, contract.startDate)}
                                    {' - '}
                                    {contract.endDate
                                        ? formatDay(locale, contract.endDate)
                                        : t('present')}
                                </Text>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm">
                                    <PiDownloadSimpleBold className="h-4 w-4 me-2" />
                                    {t('download')}
                                </Button>
                            </div>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div>
                                <Text className="text-sm text-gray-500">{t('salary')}</Text>
                                <Text className="font-semibold">{contract.salary} €</Text>
                            </div>
                            <div>
                                <Text className="text-sm text-gray-500">{t('status.label')}</Text>
                                <Text
                                    className={cn(
                                        'font-semibold',
                                        contract.status === 'active' ? 'text-green-600' : 'text-gray-500'
                                    )}
                                >
                                    {t(`status.${contract.status}`)}
                                </Text>
                            </div>
                        </div>
                    </Box>
                ))}
            </div>
        </div>
    );
}