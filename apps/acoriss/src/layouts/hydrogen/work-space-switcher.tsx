'use client';

import {useEffect, useState} from 'react';
import {Text, Select, type SelectOption} from 'rizzui';
import cn from '@core/utils/class-names';
import {useConnectProjectMutation, useGetProjectsQuery} from "@/services/projectQuery.ts";
import {signIn, useSession} from "next-auth/react";
import {setCookie} from "cookies-next";
import {organizationCookiesKey} from "@/config/constants.ts";
import {routes} from "@/config/routes.ts";
import currentProject from "@/services/project";

interface Project {
    id: string;
    name: string;
}

interface WorkSpaceSwitcherProps {
    className?: string;
    selectClassName?: string;
    dropdownClassName?: string;
    suffixClassName?: string;
}

export default function WorkSpaceSwitcher(
    {
        className,
        selectClassName,
        dropdownClassName,
        suffixClassName
    }: WorkSpaceSwitcherProps) {
    const {data = [], isLoading} = useGetProjectsQuery({});
    const [connectProject, {isLoading: isConnectLoading, error}] = useConnectProjectMutation()
    const [customOptions, setCustomOptions] = useState<SelectOption[]>([]);
    const [value, setValue] = useState<SelectOption | null>(null);
    const [loading, setLoading] = useState(false);
    const project = currentProject;

    useEffect(() => {
        const initialOption: SelectOption = {
            value: project.id,
            label: project.name,
        };
        setCustomOptions([initialOption]);
        setValue(initialOption);
    }, [project]);

    useEffect(() => {
        if (!isLoading && data.length > 0) {
            const newOptions = data.map((p: Project) => ({
                value: p.id,
                label: p.name,
            }));

            const updatedOptions = [
                ...customOptions,
                ...newOptions.filter(
                    (option) => !customOptions.some((item) => item.value === option.value)
                ),
            ];

            setCustomOptions(updatedOptions);
        }
    }, [isLoading, data]);

    const connectToProject = async (d: any) => {
        try {
            const item = data.find((p: Project) => p.id === d.value);
            if (!item)
                return;
            const response = await connectProject({project: `${item.id}`}).unwrap();
            const {token} = response
            setCookie(organizationCookiesKey, JSON.stringify({...item, token: token}));
            window.location.replace(routes.project.dashboard);
        } catch (e) {
            console.error("An error occurred while connecting to the project:", e);
        }
    }

    return (
        <Select
            options={customOptions}
            value={value}
            onChange={(value: SelectOption) => connectToProject(value)}
            displayValue={(value: SelectOption) => renderDisplayValue(value)}
            getOptionDisplayValue={(option: SelectOption) => renderOptionDisplayValue(option)}
            selectClassName={cn(
                'h-16 outline-0 border-2 ring-0 border-gray-100 hover:!border-gray-100 hover:!ring-0 focus:border-gray-100 focus:!ring-0',
                selectClassName
            )}
            className={cn(className)}
            dropdownClassName={cn('z-[9999] max-w-[250px]', dropdownClassName)}
            suffixClassName={suffixClassName}
            optionClassName={cn('dark:hover:bg-gray-300')}
            disabled={loading}
        />
    );
}

function renderDisplayValue(value: SelectOption) {
    return (
        <div className="flex items-center gap-3">
            <div>
                <Text fontWeight="medium" className="text-gray-900 font-semibold">
                    {value.label}
                </Text>
                <Text className="text-gray-500">Sélectionner un projet</Text>
            </div>
        </div>
    );
}

function renderOptionDisplayValue(option: SelectOption) {
    return (
        <div className="flex items-center gap-3">
            <div>
                <Text fontWeight="medium">{option.label}</Text>
            </div>
        </div>
    );
}
