'use client';

import Link from 'next/link';
import {useState} from 'react';
import {Button, Text, Input} from 'rizzui';
import {SubmitHandler} from 'react-hook-form';
import {Form} from '@core/ui/form';
import {routes} from '@/config/routes';
import {forgotPasswordSchema, ForgotPasswordSchema} from "@/validators/forgot-password.schema.ts";
import {useUserForgotPasswordMutation} from "@/services/userQuery.ts";
import {useRouter} from "next/navigation";

const initialValues = {
    email: '',
};

export default function ForgetPasswordForm() {
    const router = useRouter()
    const [userForgotPassword, {isLoading, error}] = useUserForgotPasswordMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<ForgotPasswordSchema> = async (data) => {
        try {
            const response = await userForgotPassword(data).unwrap();
            setReset(initialValues);
            console.log(response);
            if (response)
                router.push(`/otp?type=password_reset&token=${data.email}&redirect=/reset-password?token=${data.email}`);
        } catch (err) {
            console.error('Login failed: ', err);
        }
    };

    return (
        <>
            <Form<ForgotPasswordSchema>
                validationSchema={forgotPasswordSchema}
                resetValues={reset}
                onSubmit={onSubmit}
                useFormProps={{
                    mode: 'onChange',
                    defaultValues: initialValues,
                }}
                className="pt-1.5"
            >
                {({register, formState: {errors}}) => (
                    <div className="space-y-6">
                        <Input
                            type="email"
                            size="lg"
                            label="Email"
                            placeholder="Adresse email associée à votre compte"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('email')}
                            error={errors.email?.message}
                        />
                        <Button className="mt-2 w-full" type="submit" size="lg" isLoading={isLoading}>
                            Demander la réinitialisation
                        </Button>
                    </div>
                )}
            </Form>
            <Text
                className="mt-6 text-center text-[15px] leading-loose text-gray-500 lg:mt-8 lg:text-start xl:text-base">
                Vous avez changé d’avis ?{' '}
                <Link
                    href={routes.signIn}
                    className="font-bold text-gray-700 transition-colors hover:text-primary"
                >
                    Connexion
                </Link>
            </Text>
        </>
    );
}
