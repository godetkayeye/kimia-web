'use client';

import { Input } from 'rizzui';
import { Controller, useFormContext } from 'react-hook-form';
import UploadZone from "@core/ui/file-upload/upload-zone";
import HorizontalFormBlockWrapper from "@shared//horiozontal-block";

interface PersonalInfoFormProps {
    className?: string;
    isEditing?: boolean;
}

export default function PersonalInfoForm({
    className,
    isEditing
}: PersonalInfoFormProps) {
    const {
        register,
        control,
        clearErrors,
        setValue,
        formState: { errors },
    } = useFormContext();

    const acceptedFileTypes = {
        'image/jpeg': [],
        'image/png': [],
        'image/gif': []
    };

    return (
        <HorizontalFormBlockWrapper
            title="Informations générales"
            description="Veuillez fournir les informations générales sur le membre."
            className={className}
        >
            <Input
                label="Prénom"
                placeholder="John"
                {...register('firstname')}
                error={errors?.firstname?.message as string}
            />
            <Input
                label="Nom"
                placeholder="Doe"
                {...register('lastname')}
                error={errors?.lastname?.message as string}
            />
            <Input
                label="Postnom"
                placeholder="Kingani"
                {...register('surname')}
                error={errors?.surname?.message as string}
            />
            <Input
                label="Téléphone"
                placeholder="+243 821 234 567"
                {...register('phone')}
                error={errors?.phone?.message as string}
            />

            <Input
                label="Email"
                placeholder="john.doe@example.com"
                type="email"
                {...register('email')}
                error={errors?.email?.message as string}
            />

            {!isEditing && <Controller
                name="photo"
                control={control}
                render={({field}) => (
                    <UploadZone
                        name="photo"
                        label="Photo de profil"
                        accept={acceptedFileTypes}
                        getValues={() => field.value}
                        setValue={(_, value) => {
                            // Si value est un tableau, prendre le premier élément
                            const fileToSet = Array.isArray(value) ? value[0] : value;
                            field.onChange(fileToSet);
                            setValue('photo', fileToSet, {
                                shouldValidate: true,
                                shouldDirty: true
                            });
                            clearErrors('photo');
                        }}
                        error={errors?.photo?.message as string}
                        multiple={false}
                        className="col-start-1"
                    />
                )}
            />}
        </HorizontalFormBlockWrapper>
    );
}