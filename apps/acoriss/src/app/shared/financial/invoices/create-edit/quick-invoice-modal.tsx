'use client';

import { useState } from 'react';
import { Controller, SubmitHandler } from 'react-hook-form';
import { PiXBold } from "react-icons/pi";
import toast from 'react-hot-toast';
import { Form } from '@core/ui/form';
import {
    ActionIcon,
    Button,
    Input,
    Select,
    Text,
    Title,
} from 'rizzui';
import cn from '@core/utils/class-names';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { DatePicker } from '@core/ui/datepicker';
import { InvoiceFormInput, invoiceFormSchema } from '@/validators/create-invoice.schema';

interface QuickInvoiceModalProps {
    className?: string;
    onSuccess?: () => void;
}

const initialValues: Partial<InvoiceFormInput> = {
    fromName: '',
    fromAddress: '',
    fromPhone: '',
    toName: '',
    toAddress: '',
    toPhone: '',
    invoiceNumber: `INV-${Date.now()}`,
    createDate: new Date(),
    dueDate: new Date(),
    status: 'draft',
    shipping: 0,
    discount: 0,
    taxes: 0,
    items: [
        {
            item: '',
            description: '',
            quantity: 1,
            price: 0,
        },
    ],
};

export default function QuickInvoiceModal({ 
    className,
    onSuccess 
}: QuickInvoiceModalProps) {
    const { closeModal } = useModal();
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit: SubmitHandler<InvoiceFormInput> = async (data) => {
        try {
            setIsLoading(true);
            // TODO: Implement API call
            console.log('Invoice data:', data);
            
            toast.success(
                <Text as="b">Facture créée avec succès</Text>
            );
            
            if (onSuccess) {
                onSuccess();
            }
            closeModal();
        } catch (error) {
            console.error('Failed to create invoice:', error);
            toast.error(
                <Text as="b">
                    Une erreur est survenue lors de la création de la facture
                </Text>
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className={cn('max-w-[600px] rounded-md p-6', className)}>
            <div className="flex items-center justify-between mb-6">
                <Title as="h4" className="font-semibold">
                    Créer une facture rapide
                </Title>
                <ActionIcon variant="text" onClick={closeModal}>
                    <PiXBold className="h-5 w-5"/>
                </ActionIcon>
            </div>

            <Form<InvoiceFormInput>
                validationSchema={invoiceFormSchema}
                onSubmit={onSubmit}
                useFormProps={{
                    defaultValues: initialValues,
                }}
                className="grid gap-4"
            >
                {({ register, control, formState: { errors } }) => (
                    <>
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="De (Nom)"
                                placeholder="Votre nom ou société"
                                {...register('fromName')}
                                error={errors.fromName?.message}
                            />
                            <Input
                                label="À (Nom)"
                                placeholder="Nom du client"
                                {...register('toName')}
                                error={errors.toName?.message}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="Numéro de facture"
                                {...register('invoiceNumber')}
                                error={errors.invoiceNumber?.message}
                            />
                            <Controller
                                name="status"
                                control={control}
                                render={({ field: { value, onChange } }) => (
                                    <Select
                                        label="Statut"
                                        options={statusOptions}
                                        value={value}
                                        onChange={onChange}
                                        error={errors.status?.message}
                                    />
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <Controller
                                name="createDate"
                                control={control}
                                render={({ field: { value, onChange } }) => (
                                    <DatePicker
                                        label="Date de création"
                                        onChange={onChange}
                                        selected={value}
                                        error={errors.createDate?.message}
                                    />
                                )}
                            />
                            <Controller
                                name="dueDate"
                                control={control}
                                render={({ field: { value, onChange } }) => (
                                    <DatePicker
                                        label="Date d'échéance"
                                        onChange={onChange}
                                        selected={value}
                                        error={errors.dueDate?.message}
                                    />
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <Input
                                type="number"
                                label="Montant HT"
                                {...register('items.0.price')}
                                error={errors.items?.[0]?.price?.message}
                            />
                            <Input
                                type="number"
                                label="TVA"
                                {...register('taxes')}
                                error={errors.taxes?.message}
                            />
                            <Input
                                type="number"
                                label="Remise"
                                {...register('discount')}
                                error={errors.discount?.message}
                            />
                        </div>

                        <div className="flex justify-end gap-4 mt-6">
                            <Button
                                variant="outline"
                                onClick={closeModal}
                                className="w-24"
                            >
                                Annuler
                            </Button>
                            <Button
                                type="submit"
                                className="w-24"
                                isLoading={isLoading}
                            >
                                Créer
                            </Button>
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}