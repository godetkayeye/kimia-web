import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Text } from 'rizzui';
import cn from '@/utils/class-names';
import UploadIcon from "@core/components/shape/upload.tsx";

interface UploadZoneProps {
    name: string;
    label?: string;
    className?: string;
    error?: string;
    accept?: Record<string, string[]>;
    multiple?: boolean;
    getValues: (files: File[]) => void;
    setValue: (name: string, value: any) => void;
}

export default function UploadZone({
    name,
    label,
    className,
    error,
    accept,
    multiple = false,
    getValues,
    setValue,
}: UploadZoneProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            getValues(acceptedFiles);
            setValue(name, acceptedFiles);
        },
        [getValues, setValue, name]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        multiple,
    });

    return (
        <div className={className}>
            {label && (
                <label className="mb-1.5 block text-sm font-medium text-gray-900">
                    {label}
                </label>
            )}
            <div
                {...getRootProps()}
                className={cn(
                    'flex min-h-[160px] cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-200 p-4 hover:border-gray-900',
                    isDragActive && 'border-gray-900',
                    error && 'border-red-500 hover:border-red-500'
                )}
            >
                <input {...getInputProps()} />
                <div className="text-center">
                    <UploadIcon className="mx-auto h-8 w-8 text-gray-500" />
                    <Text className="mt-2 text-sm text-gray-600">
                        {isDragActive
                            ? 'Déposez les fichiers ici...'
                            : 'Glissez et déposez des fichiers ici, ou cliquez pour sélectionner des fichiers'}
                    </Text>
                </div>
            </div>
            {error && (
                <Text className="mt-1 text-xs text-red-500">{error}</Text>
            )}
        </div>
    );
}