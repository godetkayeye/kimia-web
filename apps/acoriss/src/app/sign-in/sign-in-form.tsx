'use client';

import Link from 'next/link';
import {useState} from 'react';
import {SubmitHandler} from 'react-hook-form';
import {Checkbox, Password, Button, Input, Text} from 'rizzui';
import {Form} from '@core/ui/form';
import {routes} from '@/config/routes';
import {loginSchema, LoginSchema} from '@/validators/login.schema';
import {signIn} from 'next-auth/react';
import {useSearchParams} from "next/navigation";

export default function SignInForm() {
    const [reset, setReset] = useState({});
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const searchParams = useSearchParams()
    const callbackUrl: string = searchParams.get('callbackUrl') ?? routes.self.index;

    const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
        try {
            setIsLoading(true)
            setErrorMessage(null)
            const result = await signIn('credentials', {
                email: data.username,
                password: data.password,
                callbackUrl
            });

            if (result?.error) {
                setErrorMessage('Échec de la connexion. Vérifiez vos identifiants.');
                return;
            }

            setIsLoading(false)
            setReset({username: '', password: '', rememberMe: false})
        } catch (err) {
            setIsLoading(false)
            setErrorMessage('Une erreur s\'est produite. Veuillez réessayer.');
            console.error('Login failed: ', err);
        }
    };

    return (
        <>
            <Form<LoginSchema>
                validationSchema={loginSchema}
                resetValues={reset}
                onSubmit={onSubmit}
            >
                {({register, formState: {errors}}) => (
                    <div className="space-y-5">
                        <Input
                            type="email"
                            size="lg"
                            label="Email"
                            placeholder="Entrez votre adresse email"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('username')}
                            error={errors.username?.message}
                        />
                        <Password
                            label="Mot de passe"
                            placeholder="Entrez votre mot de passe"
                            size="lg"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('password')}
                            error={errors.password?.message}
                        />
                        <div className="flex items-center justify-between pb-2">
                            <Checkbox
                                {...register('rememberMe')}
                                label="Se souvenir de moi"
                                variant="flat"
                                className="[&>label>span]:font-medium"
                            />
                            <Link
                                href={routes.forgotPassword}
                                className="h-auto p-0 text-sm font-semibold text-blue underline transition-colors hover:text-gray-900 hover:no-underline"
                            >
                                Mot de passe oublié ?
                            </Link>
                        </div>
                        <Button className="w-full" type="submit" size="lg" isLoading={isLoading}>
                            <span>Se connecter</span>
                        </Button>
                        {errorMessage && (
                            <p className="mt-2 text-center text-sm text-red-600">{errorMessage}</p>
                        )}
                    </div>
                )}
            </Form>
        </>
    );
}
