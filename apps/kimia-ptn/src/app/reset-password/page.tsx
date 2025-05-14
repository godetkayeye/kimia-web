"use client"

import Image from 'next/image';
import AuthWrapper from '@/app/shared/auth-layout/auth-wrapper';
import ResetPasswordForm from './reset-password-form.tsx';
import {useSearchParams} from "next/navigation";

export default function SignIn() {
    const searchParams = useSearchParams();
    const token = searchParams.get('token') || '';

    return (
        <AuthWrapper
            title={
                <>
                    Réinitialisez votre
                    <br/> mot de passe !
                </>
            }
            bannerTitle="La manière la plus simple de gérer votre projet de construction."
            bannerDescription="Simplifiez votre quotidien grâce à notre solution intuitive et efficace."
            pageImage={
                <div className="relative mx-auto aspect-[4/3.37] w-[500px] xl:w-[620px] 2xl:w-[820px]">
                    <Image
                        src={'https://isomorphic-furyroad.s3.amazonaws.com/public/auth/sign-up.webp'}
                        alt="Sign Up Thumbnail"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw"
                        className="object-cover"
                    />
                </div>
            }
        >
            <ResetPasswordForm token={token}/>
        </AuthWrapper>
    );
}
