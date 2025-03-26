'use client';

import {useState} from 'react';
import toast from 'react-hot-toast';
import {Element} from 'react-scroll';
import {zodResolver} from '@hookform/resolvers/zod';
import {SubmitHandler, useForm, FormProvider} from 'react-hook-form';
import FormFooter from '@core/components/form-footer.tsx';
import FormGeneralInfo from './form-general-info.tsx';
import cn from '@core/utils/class-names.ts';
import {useLayout} from '@/layouts/use-layout.ts';
import {BoxType, LAYOUT_OPTIONS} from '@/config/enums.ts';
import FormBalanceInitial from './form-balance-initial.tsx';
import FormNav, { FormParts } from './form-nav.tsx';
import { useCreateBoxMutation, useGetBoxQuery, useUpdateBoxMutation } from "@/services/boxesQuery";
import { boxFormSchema, type CreateBoxInput } from "@/validators/create-box.schema";
import { notFound, useRouter } from 'next/navigation';
import { routes } from '@/config/routes.ts';
import { useEffect } from 'react';

const MAP_STEP_TO_COMPONENT = {
  [FormParts.GeneralInfo]: FormGeneralInfo,
  [FormParts.Balance]: FormBalanceInitial,
};

interface IndexProps {
    id?: string;
    className?: string;
}

export default function CreateEditBoxes({ id, className }: IndexProps) {
    const [createBox] = useCreateBoxMutation();
    const [updateBox] = useUpdateBoxMutation();
    const { layout } = useLayout();
    const [isLoading, setLoading] = useState(false);
    const router = useRouter();
    const { data: box, isError } = useGetBoxQuery(id ?? '');

    const methods = useForm({
        defaultValues: {
            name: "",
            description: "",
            type: BoxType.CASHIER,
            currency: "",
            balance: 0,
            isActive: true,
        },
        resolver: zodResolver(boxFormSchema),
    });

    useEffect(() => {
        if (id && box) {
            methods.reset({
                name: box.name,
                description: box.description,
                type: box.type,
                currency: `api/currencies/${box.currency.id}`,
                balance: box.balance,
                isActive: box.isActive,
            });
        }
    }, [id, box, methods]);

    if (isError || !box) {
      //notFound();
    }

    const onSubmit: SubmitHandler<CreateBoxInput> = async (data) => {
        setLoading(true);
        try {
            if (id) {
                await updateBox({ id, data }).unwrap();
            } else {
                await createBox(data).unwrap();
            }
            toast.success(id ? "Caisse modifiée avec succès" : "Caisse créée avec succès");
            router.push(routes.financial.boxes.list);
        } catch (error) {
            toast.error(id ? "Une erreur est survenue lors de la modification" : "Une erreur est survenue lors de la création");
            console.error(error);
        } finally {
            setLoading(false);
        }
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
                        <Element name={FormParts.GeneralInfo}>
                            <FormGeneralInfo className={"pt-7 @2xl:pt-9 @3xl:pt-11"}/>
                        </Element>
                        {!id && (
                            <Element name={FormParts.Balance}>
                                <FormBalanceInitial className="pt-7 @2xl:pt-9 @3xl:pt-11"/>
                            </Element>
                        )}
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
