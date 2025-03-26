import {useFormContext} from 'react-hook-form';
import {Input, Textarea} from 'rizzui';
import FormGroup from '@/app/shared/form-group';

export default function FormGeneralInfo() {
    const {
        register,
        formState: {errors},
    } = useFormContext();

    return (
        <FormGroup
            title="Informations générales"
            description="Veuillez fournir les informations générales sur le produit."
        >
            <Input
                label="Nom"
                placeholder="Nom du produit"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('name')}
                error={errors.name?.message as string}
            />
            <Textarea
                label="Description"
                placeholder="Décrivez brièvement le produit..."
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('description')}
                error={errors.description?.message as string}
            />
            <Input
                label="Catégorie"
                placeholder="Exemple : Électronique"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('category')}
                error={errors.category?.message as string}
            />
            <Input
                label="Fabricant"
                placeholder="Nom du fabricant"
                className="col-span-full"
                labelClassName="font-medium text-gray-900"
                {...register('manufacturer')}
                error={errors.manufacturer?.message as string}
            />
        </FormGroup>
    );
}
