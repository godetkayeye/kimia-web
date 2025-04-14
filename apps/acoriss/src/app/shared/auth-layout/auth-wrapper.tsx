'use client';

import Link from 'next/link';
import logoImgText from '@public/logo.png';
import Image from 'next/image';
import {Button, Title, Text} from 'rizzui';
import {PiAppleLogoFill, PiArrowLeftBold} from 'react-icons/pi';
import {FcGoogle} from 'react-icons/fc';
import OrSeparation from '@/app/shared/auth-layout/or-separation';
import toast from 'react-hot-toast';
import {Swiper, SwiperSlide} from '@core/ui/carousel/carousel.tsx'
import {Autoplay} from "swiper/modules";

export default function AuthWrapper(
    {
        children,
        title,
        isSocialLoginActive = false,
    }: {
        children: React.ReactNode;
        title: React.ReactNode;
        description?: string;
        bannerTitle?: string;
        bannerDescription?: string;
        pageImage?: React.ReactNode;
        isSocialLoginActive?: boolean;
        isSignIn?: boolean;
    }
) {
    const slides = [
        '/bg/bg-slide-1.jpg',
        '/bg/bg-slide-2.jpg',
        '/bg/bg-slide-3.jpg',
    ];

    function handleSignIn() {
        toast.error(
            <Text>
                This is only demo purpose, click on the{' '}
                <Text as="b" className="font-semibold text-gray-900">
                    Sign In
                </Text>{' '}
                button to login.
            </Text>
        );
    }

    return (
        <>
            <Link
                href={'/'}
                className="sticky start-0 top-0 z-20 flex items-center justify-center bg-blue p-3.5 text-sm font-medium text-white md:p-4 lg:hidden"
            >
                <PiArrowLeftBold/>
                <Text className="ms-1 font-lexend">Retourner à l&#39;accueil</Text>
            </Link>

            <div
                className="min-h-screen justify-between gap-x-8 px-4 py-8 pt-10 md:pt-12 lg:flex lg:p-6 xl:gap-x-10 xl:p-7 2xl:p-10 2xl:pt-10 [&>div]:min-h-[calc(100vh-80px)]">
                <div className="relative flex w-full items-center justify-center lg:w-5/12 2xl:justify-end 2xl:pe-24">
                    <div
                        className="w-full max-w-sm md:max-w-md lg:py-7 lg:ps-3 lg:pt-16 2xl:w-[630px] 2xl:max-w-none 2xl:ps-20 2xl:pt-7">
                        <Link
                            href={'/'}
                            className="absolute -top-4 start-0 hidden p-3 text-gray-500 hover:text-gray-700 lg:flex lg:items-center 2xl:-top-7 2xl:ps-20"
                        >
                            <PiArrowLeftBold/>
                            <b className="ms-1 font-medium">Retourner à l&#39;accueil</b>
                        </Link>
                        <div
                            className="flex flex-col items-center mb-7 px-6 pt-3 text-center md:pt-0 lg:px-0 lg:text-start xl:mb-8 2xl:mb-10">
                            <Link
                                href={"/"}
                                className="mb-6 xl:mb-8 text-center"
                            >
                                <Image
                                    src={logoImgText}
                                    alt="Acoriss"
                                    className=""
                                />
                            </Link>
                            <Title
                                as="h2"
                                className="mb-5 text-[16px] leading-snug md:text-3xl md:!leading-normal lg:mb-7 lg:pe-16 lg:text-[18px] xl:text-xl 2xl:pe-8 2xl:text-2xl"
                            >
                                {title}
                            </Title>
                        </div>
                        {isSocialLoginActive && (
                            <>
                                <div className="grid grid-cols-1 gap-4 pb-5 md:grid-cols-2 md:pb-6 xl:gap-5 xl:pb-7">
                                    <Button
                                        onClick={() => handleSignIn()}
                                        variant="outline"
                                        className="h-11 w-full"
                                    >
                                        <PiAppleLogoFill className="me-2 h-4 w-4 shrink-0"/>
                                        <span className="truncate">Se connecter avec Apple</span>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        onClick={() => handleSignIn()}
                                        className="h-11 w-full"
                                    >
                                        <FcGoogle className="me-2 h-4 w-4 shrink-0"/>
                                        <span className="truncate">Se connecter avec Google</span>
                                    </Button>
                                </div>
                                <OrSeparation title="OU" className="mb-5 2xl:mb-7" isCenter/>
                            </>
                        )}

                        {children}
                    </div>
                </div>
                <div
                    className="hidden w-7/12 items-center justify-center rounded-[20px] overflow-hidden bg-gray-50 dark:bg-gray-100/40 lg:flex xl:justify-start h-[calc(100vh-60px)]">
                    <Swiper
                        modules={[Autoplay]}
                        spaceBetween={30}
                        slidesPerView={1}
                        pagination={{clickable: true}}
                        loop={true}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        className="h-full"
                    >
                        {slides.map((src, index) => (
                            <SwiperSlide key={index}>
                                <Image
                                    src={src}
                                    alt={`Slide ${index}`}
                                    className="object-cover w-full h-full"
                                    width={1000}
                                    height={2000}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

            </div>
        </>
    );
}
