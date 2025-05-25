'use client';

import React, {useEffect, useState} from "react"
import Link from 'next/link'
import Image from 'next/image'
import {Title} from 'rizzui'
import {Swiper, SwiperSlide} from '@core/ui/carousel/carousel'
import logoImgText from '@public/logo.png'
import {Autoplay} from "swiper/modules";
import useHostResolver from "@core/hooks/use-host-resolver";
import {useIsMounted} from "@core/hooks/use-is-mounted";

export default function AuthWrapper({children, title}: {
    children: React.ReactNode;
    title: React.ReactNode;
}) {

    const isMounted = useIsMounted();
    const { organizationSlug, checkOrganization } = useHostResolver();
    const [hasChecked, setHasChecked] = useState(false);

    useEffect(() => {
        if (organizationSlug && isMounted && !hasChecked) {
            checkOrganization();
            setHasChecked(true);
        }
    }, [organizationSlug, isMounted, hasChecked, checkOrganization]);

    const slides = [
        '/img/bg/auth-side-bg-2.jpg',
        '/img/bg/auth-side-bg-3.jpg',
        '/img/bg/auth-side-bg-6.jpg',
    ];

    return (
        <>
            <div
                className="min-h-screen flex justify-between gap-x-8 px-4 py-8 pt-10 md:pt-12 lg:p-6 xl:gap-x-10 xl:p-7 2xl:p-10 2xl:pt-10">
                <div className="flex w-full items-center justify-center lg:w-5/12 2xl:justify-end 2xl:pe-24">
                    <div
                        className="w-full max-w-sm md:max-w-md lg:py-7 lg:ps-3 lg:pt-16 2xl:w-[630px] 2xl:max-w-none 2xl:ps-20 2xl:pt-7">
                        <div
                            className="flex flex-col items-center mb-7 px-6 pt-3 text-center md:pt-0 lg:px-0 lg:text-start xl:mb-8 2xl:mb-10">
                            <Link href="/" className="mb-6 xl:mb-8 text-center">
                                <Image src={logoImgText} width={275} alt="PTN"/>
                            </Link>
                            <Title
                                as="h2"
                                className="mb-5 text-[16px] leading-snug md:text-3xl md:!leading-normal lg:mb-7 lg:pe-16 lg:text-[18px] xl:text-xl 2xl:pe-8 2xl:text-2xl"
                            >
                                {title}
                            </Title>
                        </div>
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
