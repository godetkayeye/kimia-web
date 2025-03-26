'use client';

import {Button, PinCode} from 'rizzui';
import {Form} from '@core/ui/form';
import {SubmitHandler} from 'react-hook-form';
import {useConfirmOTPMutation} from "@/services/otpQuery.ts";
import {useRouter} from "next/navigation";

type FormValues = {
    code: string;
};

interface OtpFormProps {
    type?: string;
    token?: string;
    redirect: string;
}

export default function OtpForm({type, token, redirect}: OtpFormProps) {
    const router = useRouter()
    const [confirmOTP, {isLoading, error}] = useConfirmOTPMutation();

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        console.log(data);
        try {
            const response = await confirmOTP({code: data.code, type: type, token: token}).unwrap();
            if (response)
                router.push(redirect);
        } catch (err) {
            console.error('Query failed: ', err);
        }
    };
    return (
        <Form<FormValues> onSubmit={onSubmit}>
            {({setValue}) => (
                <div className="space-y-10">
                    <PinCode
                        variant="outline"
                        setValue={(value) => setValue('code', String(value))}
                        size="lg"
                        length={6}
                        className="lg:justify-start"
                    />
                    <Button
                        className="w-full text-base font-medium"
                        type="submit"
                        size="lg"
                        isLoading={isLoading}
                    >
                        Vérifier le code
                    </Button>
                    <div className="">
                        <Button
                            className="-mt-4 w-full p-0 text-base font-medium text-primary underline lg:inline-flex lg:w-auto"
                            variant="text"
                        >
                            Renvoyer le code
                        </Button>
                    </div>
                </div>
            )}
        </Form>
    );
}
