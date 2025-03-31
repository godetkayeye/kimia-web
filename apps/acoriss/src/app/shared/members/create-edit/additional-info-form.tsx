import {Input} from 'rizzui';
import {Controller, useFormContext} from 'react-hook-form';
import {Member} from "@/types/member";
import HorizontalFormBlockWrapper from "@shared//account-settings/horiozontal-block.tsx";
import TagInput from "@/components/atoms/tag-input.tsx";
import dynamic from 'next/dynamic';

const QuillEditor = dynamic(() => import('@core/ui/quill-editor'), {
    ssr: false,
});

interface AdditionalInfoFormProps {
    skills: string[];
    setSkills: (skills: string[]) => void;
    certifications: string[];
    setCertifications: (certifications: string[]) => void;
    tags: string[];
    setTags: (tags: string[]) => void;
    isEditing?: boolean;
}

export default function AdditionalInfoForm(
    {
        skills,
        setSkills,
        certifications,
        setCertifications,
        tags,
        setTags,
        isEditing
    }: AdditionalInfoFormProps) {
    const {
        register,
        control,
        formState: {errors},
    } = useFormContext();

    return (
        <HorizontalFormBlockWrapper
            title="Informations additionnelles"
            description="Compétences et autres informations"
        >
            <TagInput
                label="Compétences"
                placeholder="Ajouter une compétence"
                {...register("skills")}
                tags={skills}
                setTags={setSkills}
            />
            <TagInput
                label="Certifications"
                placeholder="Ajouter une certification"
                tags={certifications}
                setTags={setCertifications}
                {...register("cetifications")}
            />
            <TagInput
                label="Tags"
                placeholder="Ajouter un tag"
                tags={tags}
                setTags={setTags}
                {...register("tags")}
            />
            <div className="col-span-full">
                <Controller
                    control={control}
                    name="biography"
                    render={({ field: { onChange, value } }) => (
                        <QuillEditor
                            value={value}
                            onChange={onChange}
                            label="Biographie"
                            error={errors.biography?.message as string}
                            className="[&>.ql-container_.ql-editor]:min-h-[100px]"
                            labelClassName="font-medium text-gray-700 dark:text-gray-600 mb-1.5"
                        />
                    )}
                />
            </div>
            <div className="col-span-full">
                <Controller
                    control={control}
                    name="note"
                    render={({ field: { onChange, value } }) => (
                        <QuillEditor
                            value={value}
                            onChange={onChange}
                            label="Note"
                            error={errors.note?.message as string}
                            className="[&>.ql-container_.ql-editor]:min-h-[100px]"
                            labelClassName="font-medium text-gray-700 dark:text-gray-600 mb-1.5"
                        />
                    )}
                />
            </div>
        </HorizontalFormBlockWrapper>
    );
}