import {useFormContext, Controller} from 'react-hook-form';
import UploadZone from '@core/ui/file-upload/upload-zone';
import FormGroup from '@/app/shared/form-group';
import cn from '@core/utils/class-names';
import {useState, useCallback} from 'react';
import Image from 'next/image';
import {ActionIcon, Text} from 'rizzui';
import {PiTrash} from 'react-icons/pi';

interface ArticleMediaProps {
    className?: string;
}

export default function ArticleMedia({className}: ArticleMediaProps) {
    const {
        control,
        setValue,
        getValues,
        clearErrors,
        formState: {errors},
    } = useFormContext();

    // Initialiser les états une seule fois au montage
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);


    const removeImage = useCallback((index: number) => {
        const currentImages = [...getValues('images')];
        currentImages.splice(index, 1);
        setValue('images', currentImages);

        const currentPreviews = [...imagePreviews];
        currentPreviews.splice(index, 1);
        setImagePreviews(currentPreviews);
    }, [getValues, setValue, imagePreviews]);

    const acceptedFileTypes = [
        'image/jpeg',
        'image/png',
        'image/gif'
    ];

    return (
        <FormGroup
            title="Images de l'article"
            description="Téléchargez les images de votre article"
            className={cn(className)}
        >
            <div className="col-span-full space-y-6">
                <div>
                    <Text className="mb-2 font-medium">Images</Text>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-4">
                        {imagePreviews.map((preview, index) => (
                            <div key={index} className="relative w-full h-32">
                                <Image
                                    src={preview}
                                    alt={`Image ${index + 1}`}
                                    fill
                                    className="object-cover rounded-md"
                                />
                                <ActionIcon
                                    size="sm"
                                    variant="solid"
                                    color="danger"
                                    className="absolute top-1 right-1"
                                    onClick={() => removeImage(index)}
                                >
                                    <PiTrash/>
                                </ActionIcon>
                            </div>
                        ))}
                    </div>

                    <Controller
                        name="images"
                        control={control}
                        render={({field}) => (
                            <UploadZone
                                name={"Images"}
                                className="h-40"
                                accept={acceptedFileTypes}
                                maxSize={10485760} // 10MB
                                getValues={() => field.value}
                                setValue={(_: any, value: any) => {
                                    // Gérer correctement les tableaux d'images
                                    let newFiles;
                                    
                                    if (Array.isArray(value)) {
                                        // Si value est déjà un tableau, l'utiliser directement
                                        newFiles = value;
                                    } else {
                                        // Sinon, créer un tableau avec cette valeur
                                        newFiles = [value];
                                    }
                                    
                                    // Récupérer les images existantes
                                    const currentImages = Array.isArray(field.value) ? [...field.value] : [];
                                    
                                    // Ajouter les nouvelles images
                                    const updatedImages = [...currentImages, ...newFiles];
                                    
                                    // Mettre à jour le champ
                                    field.onChange(updatedImages);
                                    setValue('images', updatedImages, {
                                        shouldValidate: true,
                                        shouldDirty: true
                                    });
                                    
                                    // Mettre à jour les aperçus
                                    const newPreviews = newFiles.map(file => 
                                        file instanceof File ? URL.createObjectURL(file) : file.url || ''
                                    );
                                    setImagePreviews(prev => [...prev, ...newPreviews]);
                                    
                                    clearErrors('images');
                                }}
                                error={errors?.images?.message as string}
                                multiple={true}
                            />
                        )}
                    />
                </div>
            </div>
        </FormGroup>
    );
}