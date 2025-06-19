'use client';

import WelcomeBanner from "@core/components/banners/welcome";
import HandWaveIcon from "@core/components/icons/hand-wave";
import Image from "next/image";
import welcomeImg from '@public/img/shop-illustration.png';
import Link from "next/link";
import {routes} from "@core/config/routes";
import {Button} from "rizzui";
import {PiPlusBold} from "react-icons/pi";
import HelloUser from "@shared/hello-user";
import useAuth from "@/hooks/use-auth";
import ProblemTypes from "@shared/members/dashboard/problem-types";
import {PromoBanner} from "@shared/organization/settings/integrations-settings";
import {useState} from "react";


export default function OrganizationDashboard() {
    const {user} = useAuth();
    const [showBanner, setShowBanner] = useState(true);

    return (
        <div className="@container">
            <div className="grid grid-cols-12 gap-5 3xl:gap-9">
                <WelcomeBanner
                    title={
                        <>
                            <HelloUser />, <br/> {user?.firstname}{' '}
                            <HandWaveIcon className="inline-flex h-8 w-8"/>
                        </>
                    }
                    description={
                        'Here’s What happening on your store today. See the statistics at once.'
                    }
                    media={
                        <div
                            className="absolute -bottom-6 end-4 hidden w-[300px] @2xl:block lg:w-[320px] 2xl:-bottom-7 2xl:w-[330px]">
                            <div className="relative">
                                <Image
                                    src={welcomeImg}
                                    alt="Welcome shop image form freepik"
                                    className="dark:brightness-95 dark:drop-shadow-md"
                                />
                            </div>
                        </div>
                    }
                    contentClassName="@2xl:max-w-[calc(100%-340px)]"
                    className="border border-muted bg-gray-0 pb-8 @4xl:col-span-8 @7xl:col-span-8 dark:bg-gray-100/30 lg:pb-9"
                >
                    <Link href={routes.eCommerce.createProduct} className="inline-flex">
                        <Button as="span" className="h-[38px] shadow md:h-10">
                            <PiPlusBold className="me-1 h-4 w-4"/> Ajouter un produit
                        </Button>
                    </Link>
                </WelcomeBanner>

                {showBanner && <PromoBanner className="mt-10" onClose={setShowBanner} />}

                <ProblemTypes className="col-span-full @4xl:col-span-8 @6xl:col-span-8 @7xl:col-span-8"/>
            </div>
        </div>
    );
}
