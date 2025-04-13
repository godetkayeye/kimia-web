import { z } from 'zod';
import { messages } from '@/config/messages';

export const quickInvoiceFormSchema = z.object({
  reference: z.string({
    required_error: 'This field is required',
  }),
  fromName: z.string().min(1, { message: messages.nameIsRequired }),
  toName: z.string().min(1, { message: messages.nameIsRequired }),
  // toPhone: z.string().optional(),
  toPhone: z.string().regex(/^\d{10}$/, { message: messages.invalidPhoneFormat }).optional(),

  // invoiceNumber: z.string({
  //   required_error: 'This field is required',
  // }),
  createDate: z.date({
    required_error: messages.createDateIsRequired,
  }),
  dueDate: z.date({
    required_error: messages.dueDateIsRequired,
  }),
  status: z.string({
    required_error: messages.statusIsRequired,
  }),
  // shipping: z.coerce
  //   .number()
  //   .min(1, { message: messages.shippingPriceIsRequired }),
  // discount: z.coerce.number().min(1, { message: messages.discountIsRequired }),
  // taxes: z.coerce.number().min(1, { message: messages.taxIsRequired }),
  items: z.array(
    z.object({
      item: z.string().min(1, { message: messages.itemNameIsRequired }),
      description: z.string().min(1, { message: messages.itemDescIsRequired }),
      quantity: z.coerce
        .number()
        .min(1, { message: messages.itemQtyIsRequired }),
      price: z.coerce
        .number()
        .min(1, { message: messages.itemPriceIsRequired }),
    })
  ),
});

// generate form types from zod validation schema
export type InvoiceFormInput = z.infer<typeof quickInvoiceFormSchema>;
