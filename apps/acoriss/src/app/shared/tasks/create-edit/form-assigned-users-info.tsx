import {Controller, useFieldArray, useFormContext} from 'react-hook-form';
import FormGroup from '@/app/shared/form-group';
import {ActionIcon, Button, Select} from 'rizzui';
import cn from '@core/utils/class-names';
import {PiPlusBold} from 'react-icons/pi';
import TrashIcon from "@core/components/icons/trash.tsx";
import {useCallback, useEffect, useState} from "react";
import {useGetTeamUsersQuery} from "@/services/teamQuery.ts";

interface FormRecipientInfoProps {
    className?: string;
}

const roleOptions = [
    {label: 'Chef de Projet', value: 'project_manager'},
    {label: 'Superviseur de Chantier', value: 'site_supervisor'},
    {label: 'Ingénieur', value: 'engineer'},
    {label: 'Architecte', value: 'architect'},
    {label: 'Ouvrier', value: 'laborer'},
    {label: 'Inspecteur Qualité', value: 'qa_inspector'},
    {label: 'Représentant du Client', value: 'client_representative'},
    {label: 'Sous-traitant', value: 'subcontractor'},
];

interface UserOption {
    value: string;
    label: string;
}

export default function FormAssignedUsersInfo({className}: FormRecipientInfoProps) {
    const {control} = useFormContext();
    const [userOptions, setUserOptions] = useState<UserOption[]>([]);
    const [allUsersAssigned, setAllUsersAssigned] = useState(false);
    const {
        data: users,
        isLoading: isLoading,
        error: rolesError
    } = useGetTeamUsersQuery({filters: {'status[]': 'active'}});

    const {fields, append, remove} = useFieldArray({
        control,
        name: 'assignments',
    });

    const addUser = useCallback(() => append({user: '', role: roleOptions[0].value}), [append]);

    useEffect(() => {
        if (users && users.length > 0) {
            const u = users.map((user) => ({
                value: `api/team_users/${user.id}`,
                label: user.user.fullName,
            }));
            setUserOptions(u);
        }
    }, [users, isLoading]);

    useEffect(() => {
        setAllUsersAssigned(fields.length >= userOptions.length);
    }, [fields, userOptions]);

    return (
        <FormGroup
            title="Utilisateurs assignés"
            description="Sélectionnez les utilisateurs responsables de cette tâche"
            className={cn(className)}
        >
            {fields.map((item: any, index) => {
                const selectedUsers = fields.map((field: any) => field.user);
                const availableUserOptions = userOptions.filter(option => !selectedUsers.includes(option.value) || option.value === item.user);

                return (
                    <div key={item.id} className="col-span-full flex gap-4 xl:gap-7">
                        <Controller
                            name={`assignments.${index}.user`}
                            control={control}
                            render={({field: {onChange, value}}) => (
                                <Select
                                    options={availableUserOptions}
                                    value={availableUserOptions.find(option => option.value === value) || null}
                                    onChange={(selectedOption) => onChange(selectedOption)}
                                    label={`Utilisateur ${index + 1}`}
                                    labelClassName="text-gray-900"
                                    className="w-full @2xl:w-auto @2xl:flex-grow"
                                    getOptionValue={(option: UserOption) => option.value}
                                />
                            )}
                        />

                        <Controller
                            name={`assignments.${index}.role`}
                            control={control}
                            render={({field: {onChange, value}}) => (
                                <Select
                                    options={roleOptions}
                                    value={roleOptions.find(option => option.value === value) || null}
                                    onChange={(selectedOption) => onChange(selectedOption)}
                                    label="Rôle"
                                    labelClassName="text-gray-900"
                                    className="w-full @2xl:w-auto @2xl:flex-grow"
                                    getOptionValue={(option: UserOption) => option.value}
                                />
                            )}
                        />

                        <ActionIcon
                            onClick={() => remove(index)}
                            variant="flat"
                            className="mt-7 shrink-0"
                        >
                            <TrashIcon className="h-4 w-4"/>
                        </ActionIcon>
                    </div>
                );
            })}
            {!allUsersAssigned && (
                <Button
                    onClick={addUser}
                    variant="outline"
                    className="col-span-full ml-auto w-auto"
                >
                    <PiPlusBold className="me-2 h-4 w-4"/> Ajouter un utilisateur
                </Button>
            )}
        </FormGroup>
    );
}
