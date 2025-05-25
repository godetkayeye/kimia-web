"use client";

import {Link} from "@/i18n/routing";
import Logo from "@/components/logo";
import Image from "next/image";
import NotFoundImg from "@public/img/not-found.png";
import {Button, Title} from "rizzui";
import {PiHouseLineBold} from "react-icons/pi";
import SocialItems from "@core/ui/social-shares";
import {useTranslations} from "next-intl";
import useAuth from "@/hooks/use-auth";


export const NotFoundClient = () => {
    const t = useTranslations("common");
    const {user, member} = useAuth();

    let homePath: string;
    if (member)
        homePath = "/app";
    else if (user)
        homePath = "/self";
    else
        homePath = "/";


    return (
        <div className="flex min-h-screen flex-col bg-[#F8FAFC]">
            <div className="sticky top-0 z-40 flex justify-center py-5 backdrop-blur-lg lg:backdrop-blur-none xl:py-10">
                <Link href="/">
                    <Logo/>
                </Link>
            </div>

            <div className="flex grow items-center px-6 xl:px-10">
                <div className="mx-auto text-center">
                    <Image
                        src={NotFoundImg}
                        alt="not found"
                        className="mx-auto mb-8 aspect-[360/326] max-w-[256px] xs:max-w-[370px] lg:mb-12 2xl:mb-16"
                    />
                    <Title
                        as="h1"
                        className="text-[22px] font-bold leading-normal text-gray-1000 lg:text-3xl"
                    >
                        {t("text-not-found-title")}
                    </Title>
                    <p className="mt-3 text-sm leading-loose text-gray-500 lg:mt-6 lg:text-base lg:leading-loose">
                        {t("text-we-have-been-spending-long-hours")}
                        <br className="hidden sm:inline-block"/>
                        {t("text-mailing-list-or-follow-us-on-facebook")}
                    </p>
                    <Link href={homePath}>
                        <Button
                            as="span"
                            size="xl"
                            color="primary"
                            className="mt-8 h-12 px-4 xl:h-14 xl:px-6"
                        >
                            <PiHouseLineBold className="me-1.5 text-lg"/>
                            {t("text-back-to-home")}
                        </Button>
                    </Link>
                </div>
            </div>
            <SocialItems/>
        </div>
    )
}