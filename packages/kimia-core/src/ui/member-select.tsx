
"use client";

import { useState, useEffect } from 'react';
import { Select, type SelectProps, Text } from "rizzui";
import { useGetMembersQuery } from '@core/services/memberQuery';
import { Member } from '@core/types/member';
import AvatarCard from '@core/ui/avatar-card';

interface MemberSelectProps extends Omit<SelectProps, 'options' | 'onChange'> {
    label?: string;
    placeholder?: string;
    error?: string;
    value?: string | null;
    onChange?: (value: string | null) => void;
    onSelectMember?: (member: Member | null) => void;
    clearable?: boolean;
    filters?: Record<string, any>;
    className?: string;
    required?: boolean;
}

export default function MemberSelect({
    label = 'Sélectionner un membre',
    placeholder = 'Rechercher un membre...',
    error,
    value,
    onChange,
    onSelectMember,
    filters = {},
    className,
    required,
    ...props
}: MemberSelectProps) {
    
    const { data: members = [], isLoading } = useGetMembersQuery({ filters });
    const [selectedValue, setSelectedValue] = useState<string | null>(value || null);
    
    // Synchroniser la valeur externe avec l'état interne
    useEffect(() => {
        setSelectedValue(value || null);
    }, [value]);
    
    // Convertir les membres en options pour le Select
    const memberOptions = members.map((member: Member) => ({
        value: member.id,
        label: member.fullName || `${member.firstname} ${member.lastname}`,
        email: member.email,
        avatar: member.photo?.contentUrl,
        member: member
    }));
    
    // Gérer le changement de sélection
    const handleChange = (selected: any) => {
        const selectedId = selected?.value || null;
        setSelectedValue(selectedId);
        
        if (onChange) {
            onChange(selectedId);
        }
        
        if (onSelectMember) {
            const selectedMember = selectedId 
                ? members.find((m: Member) => m.id === selectedId) || null 
                : null;
            onSelectMember(selectedMember);
        }
    };
    
    return (
        <Select
            label={label}
            placeholder={placeholder}
            options={memberOptions}
            value={selectedValue}
            onChange={handleChange}
            error={error}
            className={className}
            searchable
            getOptionValue={(option) => option.value}
            displayValue={(selected) => {
                const option = memberOptions.find(opt => opt.value === selected);
                return option ? renderDisplayValue(option) : '';
            }}
            getOptionDisplayValue={(option) => renderOptionDisplayValue(option)}
            clearable
            onClear={() => handleChange(null)}
            {...props}
        />
    );
}

function renderDisplayValue(option: any) {
    return (
        <span className="flex items-center gap-2">
            <img
                src={option.avatar || '/images/avatar-placeholder.png'}
                alt={option.label}
                className="w-7 h-7 object-cover rounded-full"
            />
            <Text>{option.label}</Text>
        </span>
    );
}

function renderOptionDisplayValue(option: any) {
    return (
        <div className="flex items-center gap-3">
            <AvatarCard
                src={option.avatar || '/images/avatar-placeholder.png'}
                name={option.label}
                description={option.email}
            />
        </div>
    );
}