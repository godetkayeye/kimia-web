'use client';

import { useEffect, useState } from 'react';
import { SubmitHandler, useForm, FormProvider } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Element } from 'react-scroll';
import { zodResolver } from '@hookform/resolvers/zod';
import FormFooter from '@core/components/form-footer.tsx';
import FormGeneralInfo from './form-general-info.tsx';
import cn from '@core/utils/class-names.ts';
import { useLayout } from '@/layouts/use-layout.ts';
import { LAYOUT_OPTIONS } from '@/config/enums.ts';
import FormNav, { FormParts } from './form-nav.tsx';
import { useUpdateInvoiceMutation } from "@/services/invoicesQuery";
import { invoiceFormSchema, type CreateInvoiceInput } from "@/validators/create-invoice.schema";
import { routes } from '@/config/routes.ts';
import { useRouter } from 'next/navigation';
import QuickInvoiceModal from '../create-edit/quick-invoice-modal.tsx';
import { useGetBoxesQuery } from '@/services/boxesQuery';

interface DetailInvoiceProps {
  id: string;
  invoice: any; // Invoice data passed from the parent
  className?: string;
}

export default function DetailInvoice({ id, invoice, className }: DetailInvoiceProps) {
  const [updateInvoice] = useUpdateInvoiceMutation();
  const { layout } = useLayout();
  const [isLoading, setLoading] = useState(false);
  const router = useRouter();
  const [isModalOpen, setModalOpen] = useState(false);
  const { data: boxes, isLoading: isBoxesLoading } = useGetBoxesQuery({});

  const methods = useForm({
    defaultValues: {
      reference: "",
      clientName: "",
      clientEmail: "",
      clientPhone: "",
      amount: 0,
      status: "",
      paymentMethod: "",
      reason: "",
      box: "",
    },
    resolver: zodResolver(invoiceFormSchema),
  });

  useEffect(() => {
    if (invoice) {
      methods.reset({
        reference: invoice.paymentReference,
        clientName: invoice.clientName,
        clientEmail: invoice.clientEmail,
        clientPhone: invoice.clientPhone,
        amount: invoice.amount,
        status: invoice.status,
        paymentMethod: invoice.paymentMethod,
        reason: invoice.items[0],
        box: invoice.box ? `/api/boxes/${invoice.box.id}` : "",
      });
    }
  }, [invoice, methods]);

  const onSubmit: SubmitHandler<CreateInvoiceInput> = async (data) => {
    setModalOpen(true); // Open the modal instead of directly submitting
  };

  const handleModalSubmit = async (data: CreateInvoiceInput) => {
    setLoading(true);
    try {
      await updateInvoice({ id, data }).unwrap();
      toast.success("Reçu modifié avec succès");
      router.push(routes.financial.invoices.list);
    } catch (error) {
      toast.error("Une erreur est survenue lors de la modification");
      console.error(error);
    } finally {
      setLoading(false);
      setModalOpen(false);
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
              <FormGeneralInfo
                className={"pt-7 @2xl:pt-9 @3xl:pt-11"}
                invoice={invoice} // Pass the invoice data to FormGeneralInfo
              />
            </Element>
          </div>
          {/* <FormFooter
            isLoading={isLoading}
            submitBtnText="Modifier"
          /> */}
        </form>
      </FormProvider>
    </div>
  );
}
