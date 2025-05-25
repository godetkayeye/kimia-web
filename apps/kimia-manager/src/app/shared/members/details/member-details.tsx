'use client';

import { useState } from 'react';
import cn from '@core/utils/class-names';
import { Member } from "@core/types/member";
import GeneralInfo from './tabs/general-info';
import Activities from './tabs/activities';
import Documents from './tabs/documents';
import Attendance from './tabs/attendance';
import Contracts from './tabs/contracts';
import { useTranslations } from 'next-intl';

const tabs = [
    { id: 'general', label: 'member.tabs.general', count: '' },
    { id: 'activities', label: 'member.tabs.activities', count: '' },
    { id: 'documents', label: 'member.tabs.documents', count: '' },
    { id: 'attendance', label: 'member.tabs.attendance', count: '' },
    { id: 'contracts', label: 'member.tabs.contracts', count: '' },
];

export default function MemberDetails({ member }: { member?: Member }) {
    const [activeTab, setActiveTab] = useState(tabs[0].id);
    const t = useTranslations();

    const renderContent = () => {
        switch (activeTab) {
            case 'general':
                return member ? <GeneralInfo member={member} /> : null;
            case 'activities':
                return <Activities />;
            case 'documents':
                return <Documents />;
            case 'attendance':
                return <Attendance member={member} />;
            case 'contracts':
                return <Contracts member={member} />;
            default:
                return null;
        }
    };

    return (
        <div className="mx-auto w-full max-w-[1294px]">
            <div className="mb-6 border-b">
                <div className="flex space-x-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={cn(
                                'relative pb-4 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900',
                                activeTab === tab.id && 'text-gray-900'
                            )}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {t(tab.label)}
                            {activeTab === tab.id && (
                                <span className="absolute bottom-0 left-0 h-0.5 w-full bg-gray-900" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            <div className="min-h-[calc(100vh-300px)]">
                {renderContent()}
            </div>
        </div>
    );
}