import { Controller, useFormContext } from 'react-hook-form';
import { Text } from 'rizzui';
import { useState } from 'react';
import { PiWarning } from 'react-icons/pi';
import HorizontalFormBlockWrapper from "@shared//horiozontal-block.tsx";
import {Option} from "@shared//members/member.types.ts";
import DoubleListSelector from "@/components/atoms/double-list-selector.tsx";
import { useTranslations } from 'next-intl';

interface PermissionsInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function PermissionsInfoForm({
    className,
    isEditing
}: PermissionsInfoFormProps) {
    const t = useTranslations('members.permissions');
    const {
        control,
        formState: { errors },
    } = useFormContext();

    // Si ce n'est pas en mode édition, afficher un message
    if (!isEditing) {
        return (
            <HorizontalFormBlockWrapper
                title={t('title')}
                description={t('description')}
                className={className}
            >
                <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg">
                    <PiWarning className="w-5 h-5 text-gray-500" />
                    <Text className="text-gray-600">
                        Les permissions pourront être configurées après la création du membre
                    </Text>
                </div>
            </HorizontalFormBlockWrapper>
        );
    }

    return (
        <HorizontalFormBlockWrapper
            title={t('title')}
            description={t('description')}
            className={className}
        >
            <Controller
                name="permissions"
                control={control}
                render={({ field: { value, onChange } }) => (
                    <DoubleListSelector
                        availableItems={availablePermissions}
                        value={value}
                        onChange={onChange}
                        translationPrefix="members.permissions"
                    />
                )}
            />
            {errors?.permissions?.message && (
                <p className="mt-1 text-sm text-red-500">
                    {errors.permissions.message as string}
                </p>
            )}
        </HorizontalFormBlockWrapper>
    );
}
