'use client';

import Link from 'next/link';
import {useState} from 'react';
import {Button, Text, Input, Password} from 'rizzui';
import {SubmitHandler} from 'react-hook-form';
import {Form} from '@core/ui/form';
import {routes} from '@/config/routes';
import {
    resetPasswordSchema,
    ResetPasswordSchema,
} from '@/validators/reset-password.schema';
import {useRouter} from "next/navigation";
import {useUserResetPasswordMutation} from "@/services/userQuery.ts";

const initialValues = {
    password: '',
    confirmPassword: '',
};

interface ResetPasswordProps {
    token: string;
}

export default function ResetPasswordForm({token}: ResetPasswordProps) {
    const router = useRouter()
    const [userResetPassword, {isLoading, error}] = useUserResetPasswordMutation();
    const [reset, setReset] = useState({});

    const onSubmit: SubmitHandler<ResetPasswordSchema> = async (data) => {
        console.log(data);
        try {
            const response = await userResetPassword({token: token, newPassword: data.password}).unwrap();
            setReset(initialValues);
            if (response)
                router.push(`/sign-in`);
        } catch (err) {
            console.error('Reset Password failed: ', err);
        }
        setReset(initialValues);
    };

    return (
        <>
            <Form<ResetPasswordSchema>
                validationSchema={resetPasswordSchema}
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
                        <Password
                            label="Mot de passe"
                            placeholder="Entrez votre nouveau mot de passe"
                            size="lg"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('password')}
                            error={errors.password?.message}
                        />
                        <Password
                            label="Confirmez le mot de passe"
                            placeholder="Confirmez votre nouveau mot de passe"
                            size="lg"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('confirmPassword')}
                            error={errors.confirmPassword?.message}
                        />
                        <Button className="mt-2 w-full" type="submit" size="lg" isLoading={isLoading}>
                            Réinitialiser le mot de passe
                        </Button>
                    </div>
                )}
            </Form>
            <Text
                className="mt-6 text-center text-[15px] leading-loose text-gray-500 lg:mt-8 lg:text-start xl:text-base">
                Vous ne souhaitez pas réinitialiser votre mot de passe ?{' '}
                <Link
                    href={routes.signIn}
                    className="font-bold text-gray-700 transition-colors hover:text-blue"
                >
                    Connectez-vous
                </Link>
            </Text>
        </>
    );
}
