import {Controller, useFormContext} from 'react-hook-form';
import {Text} from 'rizzui';
import {useState, useEffect} from 'react';
import {PiWarning} from 'react-icons/pi';
import HorizontalFormBlockWrapper from "@shared/horiozontal-block";
import {Option} from "@shared/members/member.types";
import DoubleListSelector from "@core/components/atoms/double-list-selector";
import {useTranslations} from 'next-intl';
import {useGetPermissionsQuery} from "@core/services/profileQuery";
import useAuth from "@/hooks/use-auth";

interface PermissionsInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function PermissionsInfoForm(
    {
        className,
        isEditing
    }: PermissionsInfoFormProps) {
    const t = useTranslations('members.permissions');
    const {hasPermission} = useAuth();
    const {data: permissions} = useGetPermissionsQuery();
    const [availablePermissions, setAvailablePermissions] = useState<Option[]>([]);

    const {
        control,
        formState: {errors},
    } = useFormContext();

    useEffect(() => {
        if (permissions) {
            setAvailablePermissions(
                permissions.map((p: any) => ({
                    value: p.role,
                    label: p.label
                }))
            );
        }
    }, [permissions]);

    // Vérifier si l'utilisateur a le droit de gérer les permissions
    if (!hasPermission('ROLE_MEMBER_MANAGEMENT')) {
        return null;
    }

    // Si ce n'est pas en mode édition, afficher un message
    if (!isEditing) {
        return (
            <HorizontalFormBlockWrapper
                title={t('title')}
                description={t('description')}
                className={className}
            >
                <div className="col-span-full">
                    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg">
                        <PiWarning className="w-5 h-5 text-gray-500"/>
                        <Text className="text-gray-600">
                            {t('edit_only_message')}
                        </Text>
                    </div>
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
            <div className="col-span-full">
                <Controller
                    name="permissions"
                    control={control}
                    render={({field: {value, onChange}}) => (
                        <DoubleListSelector
                            value={value}
                            onChange={onChange}
                            translationPrefix="members.permissions"
                        />
                    )}
                />
                {errors?.permissions?.message && (
                    <p className="mt-1 text-sm text-red-500 w-full">
                        {errors.permissions.message as string}
                    </p>
                )}
            </div>
        </HorizontalFormBlockWrapper>
    );
}