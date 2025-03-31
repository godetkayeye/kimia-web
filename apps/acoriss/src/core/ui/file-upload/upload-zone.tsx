import React, { useCallback, useEffect, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X } from 'lucide-react';
import { Text } from 'rizzui';
import cn from '@/utils/class-names';
import Image from 'next/image';
import { FileWithPreview } from '@/types/file';

interface UploadZoneProps {
    name: string;
    label?: string;
    className?: string;
    accept?: Record<string, string[]>;
    multiple?: boolean;
    getValues: (files: FileWithPreview[]) => void;
    error?: string;
}

export default function UploadZone({
    name,
    label,
    className,
    error,
    accept,
    multiple = false,
    getValues,
}: UploadZoneProps) {
    const [files, setFiles] = useState<FileWithPreview[]>([]);

    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            const newFiles = acceptedFiles.map(file =>
                Object.assign(file, {
                    preview: URL.createObjectURL(file)
                })
            );
            setFiles(multiple ? [...files, ...newFiles] : newFiles);
            getValues(multiple ? [...files, ...newFiles] : newFiles);
        },
        [files, getValues, multiple]
    );

    const removeFile = (fileToRemove: FileWithPreview) => {
        const updatedFiles = files.filter(file => file !== fileToRemove);
        setFiles(updatedFiles);
        getValues(updatedFiles);
        URL.revokeObjectURL(fileToRemove.preview as string);
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept,
        multiple,
    });

    useEffect(() => {
        return () => {
            files.forEach(file => {
                URL.revokeObjectURL(file.preview as string);
            });
        };
    }, [files]);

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
                    'flex min-h-[160px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-200 p-4 hover:border-gray-900',
                    isDragActive && 'border-gray-900',
                    error && 'border-red-500 hover:border-red-500'
                )}
            >
                <input {...getInputProps()} />
                {files.length > 0 ? (
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-6">
                        {files.map((file, index) => (
                            <div key={index} className="relative">
                                <Image
                                    src={file.preview as string}
                                    alt={file.name}
                                    className="h-20 w-20 rounded-lg object-cover"
                                    width={80}
                                    height={80}
                                />
                                <button
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        removeFile(file);
                                    }}
                                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white hover:bg-red-600"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center">
                        <Upload className="mx-auto h-8 w-8 text-gray-500" />
                        <Text className="mt-2 text-sm text-gray-600">
                            {isDragActive
                                ? 'Déposez les fichiers ici...'
                                : 'Glissez et déposez des fichiers ici, ou cliquez pour sélectionner des fichiers'}
                        </Text>
                    </div>
                )}
            </div>
            {error && (
                <Text className="mt-1 text-xs text-red-500">{error}</Text>
            )}
        </div>
    );
}