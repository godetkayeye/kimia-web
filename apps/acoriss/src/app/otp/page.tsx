"use client"

import {Text} from 'rizzui';
import OtpForm from './otp-form';
import AuthWrapper from '@/app/shared/auth-layout/auth-wrapper';
import Image from 'next/image';
import {useSearchParams} from 'next/navigation';

export default function OtpPage() {
    const searchParams = useSearchParams();
    const type = searchParams.get('type') || '';
    const token = searchParams.get('token') || '';
    const redirect = searchParams.get('redirect') || '';

    return (
        <AuthWrapper
            title="Entrez votre OTP"
            bannerTitle="La manière la plus simple de gérer votre projet de construction."
            bannerDescription="Simplifiez votre quotidien grâce à notre solution intuitive et efficace."
            pageImage={
                <div className="relative mx-auto aspect-[4/3.37] w-[500px] xl:w-[620px] 2xl:w-[820px]">
                    <Image
                        src={
                            'https://isomorphic-furyroad.s3.amazonaws.com/public/auth/sign-up.webp'
                        }
                        alt="Sign Up Thumbnail"
                        fill
                        priority
                        sizes="(max-width: 768px) 100vw"
                        className="object-cover"
                    />
                </div>
            }
        >
            <Text
                className="-mt-1 mb-9 text-center text-[15px] leading-[1.85] text-gray-700 md:text-base md:!leading-loose lg:text-start xl:-mt-6">
                Veuillez saisir le code OTP reçu par email ou par SMS pour continuer.
            </Text>
            <OtpForm type={type} token={token} redirect={redirect}/>
        </AuthWrapper>
    );
}
