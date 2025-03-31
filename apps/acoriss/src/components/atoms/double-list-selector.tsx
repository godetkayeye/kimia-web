'use client';

import {Button, FieldError, Text, Title} from 'rizzui';
import {PiArrowLeftBold, PiArrowRightBold} from 'react-icons/pi';
import {useEffect, useState} from 'react';
import {useDebounce} from '@/hooks/use-debounce';
import SearchInput from "@/components/atoms/search-input.tsx";
import cn from "@/utils/class-names.ts";
import HorizontalFormBlockWrapper from "@shared//horiozontal-block.tsx";
import {useGetPermissionsQuery} from "@/services/profileQuery.ts";
import {FieldErrorsImpl, Merge} from "react-hook-form";

export interface Option {
    label: string;
    value: string;
}

interface DoubleListSelectorProps {
    value?: string[];
    onChange?: (values: string[]) => void;
    availableTitle?: string;
    assignedTitle?: string;
    className?: string;
    error?: string;
}

export default function DoubleListSelector(
    {
        value = [],
        onChange,
        availableTitle = "Available Items",
        assignedTitle = "Assigned Items",
        className,
        error
    }: DoubleListSelectorProps) {
    const [selectedAvailable, setSelectedAvailable] = useState<string[]>([]);
    const [selectedAssigned, setSelectedAssigned] = useState<string[]>([]);
    const [searchText, setSearchText] = useState('');
    const [assignedSearchText, setAssignedSearchText] = useState('');
    const {data: permissions, isLoading: isLoadingPermissions} = useGetPermissionsQuery();
    const [availableItems, setAvailableItems] = useState<Option[]>([]);

    useEffect(() => {
        if (permissions && permissions.length > 0) {
            const options = permissions.map((permission) => ({
                label: permission.label,
                value: permission.role
            }));
            setAvailableItems(options);
        }
    }, [permissions]);

    const debouncedSearchText = useDebounce(searchText, 300);
    const debouncedAssignedSearchText = useDebounce(assignedSearchText, 300);

    const assignedItems = availableItems.filter(p => value?.includes(p.value));
    const unassignedItems = availableItems.filter(p => !value?.includes(p.value));

    const filteredUnassignedItems = debouncedSearchText
        ? unassignedItems.filter(p =>
            p.label.toLowerCase().includes(debouncedSearchText.toLowerCase()) ||
            p.value.toLowerCase().includes(debouncedSearchText.toLowerCase())
        )
        : unassignedItems;

    const filteredAssignedItems = debouncedAssignedSearchText
        ? assignedItems.filter(p =>
            p.label.toLowerCase().includes(debouncedAssignedSearchText.toLowerCase()) ||
            p.value.toLowerCase().includes(debouncedAssignedSearchText.toLowerCase())
        )
        : assignedItems;

    const handleMoveToAssigned = () => {
        const newValue = [...(value || []), ...selectedAvailable];
        onChange?.(newValue);
        setSelectedAvailable([]);
    };

    const handleMoveToAvailable = () => {
        const newValue = (value || []).filter(v => !selectedAssigned.includes(v));
        onChange(newValue);
        setSelectedAssigned([]);
    };
    const PermissionList = (
        {
            items,
            selected,
            onSelect,
            title,
            showSearch = false,
            onSearch,
            searchValue = '',
            isSearching = false
        }: {
            items: any[],
            selected: string[],
            onSelect: (values: string[]) => void,
            title: string,
            showSearch?: boolean,
            onSearch?: (value: string) => void,
            searchValue?: string,
            isSearching?: boolean
        }) => (
        <div className="flex h-[400px] flex-col flex-1 rounded-lg border border-gray-200">
            <div className="border-b border-gray-200 p-3">
                <Title as="h6" className="font-semibold">
                    {title}
                </Title>
                <Text className="text-sm text-gray-500">
                    {items.length} permission{items.length > 1 ? 's' : ''}
                </Text>
                {showSearch && (
                    <div className="mt-2">
                        <SearchInput
                            placeholder="Rechercher une permission..."
                            value={searchValue}
                            onChange={(e) => onSearch?.(e.target.value)}
                            isSearching={isSearching}
                        />
                    </div>
                )}
            </div>
            <div className="flex flex-col gap-1 overflow-auto p-3">
                {items.map((item) => (
                    <div
                        key={item.value}
                        onClick={() => {
                            if (selected.includes(item.value)) {
                                onSelect(selected.filter(v => v !== item.value));
                            } else {
                                onSelect([...selected, item.value]);
                            }
                        }}
                        className={cn(
                            'cursor-pointer rounded-lg p-2 transition-colors',
                            selected.includes(item.value)
                                ? 'bg-primary text-white'
                                : 'hover:bg-gray-100'
                        )}
                    >
                        {item.label}
                    </div>
                ))}
                {items.length === 0 && (
                    <div className="flex items-center justify-center h-full">
                        <Text className="text-gray-500">
                            {searchValue ? "Aucun résultat trouvé" : "Aucune permission disponible"}
                        </Text>
                    </div>
                )}
            </div>
        </div>
    );

    if (isLoadingPermissions) {
        return (
            <HorizontalFormBlockWrapper
                title="Permissions"
                description="Gestion des permissions du membre"
                className={className}
            >
                <div className="flex items-center justify-center p-8">
                    <Text>Chargement des permissions...</Text>
                </div>
            </HorizontalFormBlockWrapper>
        );
    }

    return (
        <>
            <div className="flex items-start gap-4 col-span-full">
                <PermissionList
                    items={filteredUnassignedItems}
                    selected={selectedAvailable}
                    onSelect={setSelectedAvailable}
                    title={availableTitle}
                    showSearch={true}
                    onSearch={setSearchText}
                    searchValue={searchText}
                    isSearching={searchText !== debouncedSearchText}
                />
                <div className="flex flex-col items-center justify-center gap-4 pt-20">
                    <Button
                        variant="outline"
                        onClick={handleMoveToAssigned}
                        disabled={selectedAvailable.length === 0}
                    >
                        <PiArrowRightBold className="h-5 w-5"/>
                    </Button>
                    <Button
                        variant="outline"
                        onClick={handleMoveToAvailable}
                        disabled={selectedAssigned.length === 0}
                    >
                        <PiArrowLeftBold className="h-5 w-5"/>
                    </Button>
                </div>
                <PermissionList
                    items={filteredAssignedItems}
                    selected={selectedAssigned}
                    onSelect={setSelectedAssigned}
                    title={assignedTitle}
                    showSearch={true}
                    onSearch={setAssignedSearchText}
                    searchValue={assignedSearchText}
                    isSearching={assignedSearchText !== debouncedAssignedSearchText}
                />
            </div>

            {error && (
                <p className="mt-1 text-sm text-red-500">
                    {error}
                </p>
            )}
        </>
    );
}