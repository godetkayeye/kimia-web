"use client";

import {Avatar, cn, Title} from "rizzui";
import {HiPlus} from "react-icons/hi";
import {MdOutlineHomeWork} from "react-icons/md";
import Image from "next/image";
import {setCookie} from "cookies-next";
import {routes} from "@core/config/routes";
import {useConnectOrganizationMutation, useGetOrganizationsQuery} from "@core/services/organizationQuery";
import {organizationCookiesKey} from "@/config/constants";
import toast from "react-hot-toast";
import useAuth from "@/hooks/use-auth";
import HelloUser from "@shared/hello-user";
import HandWaveIcon from "@core/components/icons/hand-wave";
import {useTranslations} from "next-intl";
import {Organization} from "@core/types/organization";
import {LoadingSpinner} from "@/layouts/loading-spinner";
import { useRouter } from 'next/navigation'

export default function SelfPage() {

    return (
        <section>
            <Greeting/>
            <Organizations/>
        </section>
    );
}

function Greeting() {
    const {user} = useAuth();
    const photoDefault = "https://isomorphic-furyroad.s3.amazonaws.com/public/avatars/avatar-01.webp"

    return (
        <div className="text-center mb-10">
            <Avatar
                src={user?.image?.contentUrl || photoDefault}
                name={user?.fullName ?? ''}
                size="xl"
                className="border border-gray-100 bg-transparent"
            />
            <Title as="h1" className="mb-2 mt-2 text-lg">
                <HelloUser name={user?.firstname ?? ''}/> {' '}
                <HandWaveIcon className="inline-flex h-5 w-5"/>
            </Title>
        </div>
    )
}

const Organizations = () => {
    const {data: organizations, isLoading} = useGetOrganizationsQuery({});
    const t = useTranslations()
    const [connectOrganization, {isLoading: isConnectionLoading}] = useConnectOrganizationMutation()
    const router = useRouter();

    const connectToOrganization = async (organization: Organization) => {
        try {
            const response = await connectOrganization({organizationId: `${organization.id}`}).unwrap();
            const {token} = response
            setCookie(organizationCookiesKey, JSON.stringify({...organization, token: token}));
            router.push(routes.organizations.dashboard);
        } catch (e) {
            console.error("An error occurred while connecting to the project:", e);
            toast.error("An error occurred while connecting to the project");
        }
    }

    const themeColor = "primary";

    const cardClass: string = cn(
        "group hover:shadow transition duration-150 ease-in-out border hover:border-gray-300",
        "dark:hover:border-gray-800 dark:border dark:border-gray-600 w-full h-full rounded-2xl overflow-hidden",
        "h-[90px]"
    )

    const cardImageClass = cn(
        "h-full w-[90px] bg-gray-50 rounded overflow-hidden",
        "flex items-center justify-center text-xl");

    if (isConnectionLoading) {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center">
                <LoadingSpinner />
            </div>
        )
    }

    return (
        <div className="container mx-auto h-full mb-10">
            <div className="h-full flex flex-col">
                <BlockTitle
                    title={t("wellcome.organizations.title")}
                    description={t("wellcome.organizations.description")}
                />
                <div className={'grid grid-cols-1 md:grid-cols-3 sm:grid-cols-2 gap-4 w-full'}>
                    <div className="w-full">
                        <button
                            type="button"
                            className={`${cardClass} border-dashed dark:border-dashed h-full`}
                        >
                            <div className="flex items-center gap-4">
                                <div
                                    className={cn(
                                        `h-[90px] w-[90px] bg-${themeColor}-100 text-${themeColor}-600 dark:bg-${themeColor}-500/20`,
                                        `dark:text-${themeColor}-100 flex items-center bg-gray-50 dark:bg-gray-100`
                                    )}>
                                    <HiPlus size={30} className={"mx-auto"}/>
                                </div>
                                <div>
                                    <div className="flex flex-col gap-2 items-start">
                                        <div
                                            className="group-hover:text-black group-hover:dark:text-white font-bold leading-none">
                                            {t("wellcome.organizations.add")}
                                        </div>
                                        <div
                                            className="group-hover:text-black group-hover:dark:text-white group-dark:hover:text-white text-xs">
                                            {t("wellcome.organizations.add-description")}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </button>
                    </div>
                    {isLoading ? [...Array(11)].map(
                        (_, index) => (
                            <div className="w-full" key={index.valueOf()}>
                                <div className={cn(
                                    cardClass,
                                    "rounded-md animate-pulse bg-gray-300"
                                )}/>
                            </div>
                        )
                    ) : (
                        organizations?.map((organization: any, key: number) => {
                            return (
                                <div className="w-full" key={key.valueOf()}>
                                    <button
                                        type="button"
                                        className={cardClass}
                                        onClick={() => connectToOrganization(organization)}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div
                                                className={cardImageClass}>
                                                {organization.thumbnail?.name ? (
                                                    <Image
                                                        className=""
                                                        src={organization.thumbnail.name}
                                                        width={90}
                                                        height={90}
                                                        alt={""}
                                                    />
                                                ) : (
                                                    <MdOutlineHomeWork size={30}/>
                                                )}
                                            </div>
                                            <div>
                                                <div className="flex flex-col items-start">
                                                    <div
                                                        className="group-hover:text-black group-hover:dark:text-white font-bold leading-none">
                                                        {organization.name}
                                                    </div>
                                                    <div
                                                        className="group-hover:text-black group-hover:dark:text-white group-dark:hover:text-white text-xs">
                                                        {organization.slogan}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                </div>
                            )
                        })
                    )}
                </div>
            </div>
        </div>
    )
}

const BlockTitle = ({title, description}: { title: string, description: string }) => {
    return (
        <div className="mb-8">
            <h5 className="mb-1">
                {title}
            </h5>
            <p className="text-xs">
                {description}
            </p>
        </div>
    )
}
