'use client';

import Link from 'next/link';
import {useState} from 'react';
import {SubmitHandler} from 'react-hook-form';
import {PiArrowRightBold} from 'react-icons/pi';
import {Password, Checkbox, Button, Input, Text} from 'rizzui';
import {Form} from '@core/ui/form';
import {routes} from '@/config/routes';
import {SignUpSchema, signUpSchema} from '@/validators/signup.schema';
import {signIn} from "next-auth/react";

const initialValues = {
    firstname: '',
    lastname: '',
    phone: null,
    email: '',
    plainPassword: '',
    confirmPassword: '',
    isAgreed: false,
};

export default function SignUpForm() {
    const [reset, setReset] = useState({});
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isLoading, setLoading] = useState<boolean>(false);

    const onSubmit: SubmitHandler<SignUpSchema> = async (data) => {
        try {
            setLoading(true)
            const result = await signIn('register', {...data, callbackUrl: '/app/self',});
            if (result?.error) {
                setErrorMessage("Échec de l'inscription vérifiez vos identifiants.");
                return;
            }

            setLoading(false)
            setReset({...initialValues, isAgreed: false});
        } catch (err) {
            setLoading(false)
            setErrorMessage("Une erreur s'est produite. Veuillez réessayer.");
            console.error('Login failed: ', err);
        }
    };

    return (
        <>
            <Form<SignUpSchema>
                validationSchema={signUpSchema}
                resetValues={reset}
                onSubmit={onSubmit}
                useFormProps={{
                    defaultValues: initialValues,
                }}
            >
                {({register, formState: {errors}}) => (
                    <div className="flex flex-col gap-x-4 gap-y-5 md:grid md:grid-cols-2 lg:gap-5">
                        <Input
                            type="text"
                            size="lg"
                            label="Nom"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('lastname')}
                            error={errors.lastname?.message}
                        />
                        <Input
                            type="text"
                            size="lg"
                            label="Prénom"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('firstname')}
                            error={errors.firstname?.message}
                        />
                        <Input
                            type="email"
                            size="lg"
                            label="Email"
                            className="col-span-2 [&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('email')}
                            error={errors.email?.message}
                        />
                        <Password
                            label="Mot de passe"
                            size="lg"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('plainPassword')}
                            error={errors.plainPassword?.message}
                        />
                        <Password
                            label="Confirmer mot de passe"
                            size="lg"
                            className="[&>label>span]:font-medium"
                            inputClassName="text-sm"
                            {...register('confirmPassword')}
                            error={errors.confirmPassword?.message}
                        />
                        <div className="col-span-2 flex items-start">
                            <Checkbox
                                {...register('isAgreed')}
                                className="[&>label>span]:font-medium [&>label]:items-start"
                                label={
                                    <>
                                        En vous inscrivant, vous avez acceptez{' '}
                                        <Link
                                            href="/"
                                            className="font-medium text-blue transition-colors hover:underline"
                                        >
                                            nos conditions d&#39;utilisation
                                        </Link>{' '}
                                        et{' '}
                                        <Link
                                            href="/"
                                            className="font-medium text-blue transition-colors hover:underline"
                                        >
                                            notre politique de confidentialité
                                        </Link>
                                    </>
                                }
                            />
                        </div>
                        <Button size="lg" type="submit" className="col-span-2 mt-2" isLoading={isLoading}>
                            <span>Créer mon compte</span>{' '}
                            <PiArrowRightBold className="ms-2 mt-0.5 h-5 w-5"/>
                        </Button>
                    </div>
                )}
            </Form>
            <Text className="mt-6 text-center leading-loose text-gray-500 lg:mt-8 lg:text-start">
                Déjà inscrit ?{' '}
                <Link
                    href={routes.signIn}
                    className="font-semibold text-gray-700 transition-colors hover:text-blue"
                >
                    Connectez-vous
                </Link>
            </Text>
        </>
    );
}
