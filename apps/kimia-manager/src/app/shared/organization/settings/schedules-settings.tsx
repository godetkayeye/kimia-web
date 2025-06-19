'use client'

import { Button, Title } from 'rizzui'
import LoggedInDevices from '@shared/organization/settings/logged-in-devices/table'
import HorizontalFormBlockWrapper from '@shared/organization/settings/horiozontal-block'
import AddScheduleModalView from '@shared/organization/settings/modal/add-schedule'
import { useModal } from '@/app/shared/modal-views/use-modal'
import { loggedInDeviceData } from '@/data/logged-in-device'
import { PiPlusBold } from 'react-icons/pi'
import { useTranslations } from 'next-intl'

export default function SchedulesSettingsView() {
    const { openModal } = useModal()
    const t = useTranslations()

    return (
        <div className="@container">
            <HorizontalFormBlockWrapper
                childrenWrapperClassName="gap-0 @lg:gap-0"
                title={t('organization.settings.schedule.title')}
                description={t('organization.settings.schedule.description')}
                titleClassName="text-xl font-semibold"
            >
                <div className="col-span-2 flex justify-end gap-4">
                    <Button
                        type="button"
                        onClick={() =>
                            openModal({
                                view: <AddScheduleModalView />
                            })
                        }
                    >
                        <PiPlusBold className="me-1.5 h-4 w-4" />
                        {t('organization.settings.schedule.add')}
                    </Button>
                </div>

                <LoggedInDevices
                    data={loggedInDeviceData}
                    className="@xs:col-span-full"
                />
            </HorizontalFormBlockWrapper>
        </div>
    )
}
