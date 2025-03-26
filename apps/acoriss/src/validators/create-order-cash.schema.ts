import {z} from 'zod';
import {messages} from '@/config/messages';

const addressSchema = z.object({
  customerName: z.string().min(1, {message: messages.customerNameIsRequired}),
  phoneNumber: z
    .string({
      required_error: messages.phoneNumberIsRequired,
    })
    .min(2, {message: messages.phoneNumberIsRequired}),
  country: z.string().min(1, {message: messages.countryIsRequired}),
  state: z.string().min(1, {message: messages.stateIsRequired}),
  city: z.string().min(1, {message: messages.cityIsRequired}),
  zip: z.string().min(1, {message: messages.zipCodeRequired}),
  street: z.string().min(1, {message: messages.streetIsRequired}),
});

// form zod validation schema
export const orderCashFormSchema = z.object({
  payouts: z
    .object({
      amount: z.string().optional(),
      currency: z.string().optional(),
    })
    .optional(),
  client: z
    .object({
      customerName: z.string().optional(),
      phoneNumber: z.string().optional(),
    })
    .optional(),
  currency: z.string().optional(),
  paymentMethod: z.string().optional(),
  cardNumber: z.string().optional(),
});

// generate form types from zod validation schema
export type CreateOrderCashInput = z.infer<typeof orderCashFormSchema>;
