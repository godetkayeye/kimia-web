import Image from 'next/image';
import {Button, Text, Title} from 'rizzui';
import cn from '@core/utils/class-names.ts';
import selfLogo from 'public/self-logo.webp';
import {PiPlusBold} from "react-icons/pi";
import Link from "next/link";
import {routes} from "@/config/routes.ts";
import {useSession} from "next-auth/react";
import greeting from "@/utils/greeting.ts";

export default function SelfHeader({className}: { className?: string }) {
    const {data: session} = useSession()

    return (
        <div
            className={cn(
                'min-h-{344px} bg-gradient-to-r from-orange-500 to-pink-500 dark:bg-gray-100 rounded-xl relative mb-8 grid grid-cols-1 items-center px-6 pt-6 @lg:grid-cols-2 @lg:px-12 @7xl:px-24 @[2192px]:flex @[2192px]:items-center @[2192px]:justify-center dark:rounded-[10px] dark:border dark:border-muted dark:bg-gray-100/50',
                className
            )}
        >
            <div className="z-10 pb-6 @2xl:pb-0">
                <Title
                    className="mb-6 text-2xl font-semibold leading-8 @2xl:leading-8 @4xl:text-4xl @4xl:leading-[40px]">
                    {greeting()} <br className="hidden @7xl:block"/>
                    {session?.user?.fullName}
                </Title>
                <Text className="leading-6 text-white">
                    Heureux de vous revoir, voyons ce que vous allez accomplir aujourd’hui !
                </Text>
                <Link href={routes.project.create} className="inline-flex mt-5">
                    <Button
                        as="span" color="primary" variant="solid"
                        className="h-[38px] shadow-lg hover:shadow-xl transition-all">
                        <PiPlusBold className="me-1 h-4 w-4"/> Créer un nouveau projet
                    </Button>
                </Link>
            </div>

            <Image
                src={selfLogo}
                alt="image"
                width={470}
                height={320}
                loading="eager"
                className="relative z-10 @lg:ml-6 dark:grayscale"
            />
        </div>
    );
}
