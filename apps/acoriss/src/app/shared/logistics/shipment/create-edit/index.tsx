'use client';

import {useState} from 'react';
import toast from 'react-hot-toast';
import {Element} from 'react-scroll';
import {zodResolver} from '@hookform/resolvers/zod';
import {SubmitHandler, useForm, FormProvider} from 'react-hook-form';
import FormFooter from '@core/components/form-footer';
import FormGeneralInfo from './form-material-info.tsx';
import FormQuantityAndUnit from './form-quantity-unit-info.tsx';
import FormWarrantyAndLocation from "./form-warranty-info.tsx";
import FormNav, {
    FormParts,
} from '@/app/shared/logistics/shipment/create-edit/form-nav';
import {defaultValues} from '@/app/shared/logistics/shipment/create-edit/form-utils';
import cn from '@core/utils/class-names';
import {
    shipmentFormSchema,
    CreateShipmentInput,
} from '@/validators/create-material.schema.ts';
import {useLayout} from '@/layouts/use-layout';
import {LAYOUT_OPTIONS} from '@/config/enums';
import FormPrice from "./form-price-info.tsx";

const MAP_STEP_TO_COMPONENT = {
    [FormParts.GeneralInfo]: FormGeneralInfo, // Informations générales
    [FormParts.QuantityAndUnit]: FormQuantityAndUnit, // Quantité et unité
    [FormParts.Price]: FormPrice, // Prix et projet associé
    [FormParts.WarrantyAndLocation]: FormWarrantyAndLocation, // Garantie et localisation
}

interface IndexProps {
    id?: string;
    className?: string;
    shipment?: CreateShipmentInput;
}

export default function CreateEditShipment({id, shipment, className,}: IndexProps) {
    const {layout} = useLayout();
    const [isLoading, setLoading] = useState(false);

    const methods = useForm({
        defaultValues: defaultValues(shipment),
        resolver: zodResolver(shipmentFormSchema),
    });

    const onSubmit: SubmitHandler<CreateShipmentInput> = (data) => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            console.log('create_shipping_data', data);
            toast.success('Shipment Created Successfully');
            methods.reset();
        }, 600);
    };

    return (
        <div className="@container">
            <FormNav
                className={cn(layout === LAYOUT_OPTIONS.BERYLLIUM && '2xl:top-[72px]')}
            />
            <FormProvider {...methods}>
                <form
                    className={cn('mt-6', className)}
                    onSubmit={methods.handleSubmit(onSubmit)}
                >
                    <div className="mb-10 grid gap-7 divide-y divide-dashed divide-gray-200 @2xl:gap-9 @3xl:gap-11">
                        {Object.entries(MAP_STEP_TO_COMPONENT).map(([key, Component]) => (
                            <Element
                                key={key}
                                name={FormParts[key as keyof typeof FormParts]}
                            >
                                <Component className="pt-7 @2xl:pt-9 @3xl:pt-11"/>
                            </Element>
                        ))}
                    </div>
                    <FormFooter
                        isLoading={isLoading}
                        submitBtnText={id ? 'Modifier' : 'Créer'}
                    />
                </form>
            </FormProvider>
        </div>
    );
}
