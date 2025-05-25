import { useFormContext, Controller } from "react-hook-form";
import { Input, Select, Textarea } from "rizzui";
import FormGroup from '@shared/form-group.tsx';
import { BoxType } from "@/config/enums";
import { useEffect } from "react";
import cn from "@core/utils/class-names";
import { Invoice } from "@/types/invoice";

export const boxTypeOptions = [
  { label: "Mobile Money", value: BoxType.MOBILE },
  { label: "Banque", value: BoxType.BANK },
  { label: "Caisse", value: BoxType.CASHIER },
];

interface FormGeneralInfoProps {
  className?: string;
  invoice?: Invoice; // Optional invoice data
  isReadOnly?: boolean; // Lock fields if true
}

export default function FormGeneralInfo({ className, invoice, isReadOnly = true }: FormGeneralInfoProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  useEffect(() => {
    if (invoice) {
      console.log("Selected invoice:", invoice); // Log the selected invoice
    }
  }, [invoice]);

  return (
    <FormGroup
      title="Informations générales"
      description={
        <>
          <span style={{ fontWeight: "600" }}>Numéro du reçu :</span> {invoice?.reference}
          <br />
          <span style={{ fontWeight: "600" }}>Date de création :</span> {invoice?.createdAt || "Non disponible"}
        </>
      }
      className={cn(className)}
    >
      <Controller
        name="reference"
        control={control}
        render={({ field }) => (
          <Input
            label="Référence"
            {...field}
            value={invoice?.paymentReference || ""}
            error={errors.reference?.message as string}
          />
        )}
      />
      <Controller
        name="clientName"
        control={control}
        render={({ field }) => (
          <Input
            label="Nom du client"
            {...field}
            value={field.value || invoice?.clientName || ""}
            error={errors.clientName?.message as string}
          />
        )}
      />
      <Controller
        name="clientEmail"
        control={control}
        render={({ field }) => (
          <Input
            label="Email du client"
            {...field}
            value={field.value || invoice?.clientEmail || "Non disponible"}
            error={errors.clientEmail?.message as string}
          />
        )}
      />
      <Controller
        name="clientPhone"
        control={control}
        render={({ field }) => (
          <Input
            label="Téléphone du client"
            {...field}
            value={field.value || invoice?.clientPhone || "Non disponible"}
            error={errors.clientPhone?.message as string}
          />
        )}
      />
      <Controller
        name="amount"
        control={control}
        render={({ field }) => (
          <Input
            label="Montant"
            type="number"
            {...field}
            value={field.value || invoice?.amount || ""}
            suffix={invoice?.currency?.code || "USD"}
            error={errors.amount?.message as string}
          />
        )}
      />
      <Controller
        name="reason"
        control={control}
        render={({ field }) => (
          <Textarea
            label="Raison"
            {...field}
            value={field.value || invoice?.items?.[0] || ""}
            error={errors.reason?.message as string}
          />
        )}
      />
      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <Select
            label="Statut"
            options={[
              { value: "paid", label: "Payé" },
              { value: "cancelled", label: "Annulé" },
            ]}
            {...field}
            value={field.value || invoice?.status || ""}
            error={errors.status?.message as string}
          />
        )}
      />
      <Controller
        name="paymentMethod"
        control={control}
        render={({ field }) => (
          <Select
            label="Méthode de paiement"
            options={[
              { value: "cash", label: "Espèces" },
              { value: "card", label: "Carte" },
            ]}
            {...field}
            value={field.value || invoice?.paymentMethod || ""}
            error={errors.paymentMethod?.message as string}
          />
        )}
      />
    </FormGroup>
  );
}
