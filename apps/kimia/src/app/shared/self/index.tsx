"use client";

import {Avatar, cn, Title} from "rizzui";
import {HiPlus} from "react-icons/hi";
import {useColorPresets} from "@/layouts/settings/use-theme-color.ts";
import {MdOutlineHomeWork} from "react-icons/md";
import Image from "next/image";
import {useSession} from 'next-auth/react';
import {setCookie} from "cookies-next";
import {routes} from "@/config/routes";
import {useConnectOrganizationMutation, useGetOrganizationsQuery} from "@/services/organizationQuery.ts";
import {organizationCookiesKey} from "@/config/constants.ts";
import {useRouter} from 'next/navigation';
import {Suspense, useEffect} from 'react';
import {toast} from "react-toastify";

export default function SelfPage() {
    const {data: session, status} = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.replace(routes.auth.login);
        }
    }, [status, router]);

    if (status === 'loading') {
        return <Suspense/>;
    }

    return (
        <section>
            <Greeting/>
            <Organizations/>
        </section>
    );
}

function Greeting() {
    const {data: session} = useSession();
    const user = session?.user

    const renderWelcomeMsg = (currentTime = new Date()) => {
        const currentHour = currentTime.getHours()
        const splitAfternoon = 12
        const splitEvening = 17

        if (currentHour >= splitAfternoon && currentHour <= splitEvening)
            return 'Bon après midi'
        else if (currentHour >= splitEvening)
            return 'Bonsoir'

        return 'Bonjour'
    }

    return (
        <div className="text-center mb-10">
            <Avatar
                size="xl"
                className="border border-gray-100 bg-transparent"
                name={session?.user?.fullName || 'User'}
            />
            <Title as="h1" className="mb-2 mt-2">
                {renderWelcomeMsg()} {user?.fullName ?? ""}
            </Title>
        </div>
    )
}

const Organizations = () => {
    const {data: organizations, isLoading} = useGetOrganizationsQuery({});
    const {colorPresets} = useColorPresets()
    const [connectOrganization, {isLoading: isConnectionLoading}] = useConnectOrganizationMutation()

    const connectToOrganization = async (organization: any) => {
        try {
            const response = await connectOrganization({organizationId: `${organization.id}`}).unwrap();
            const {token} = response
            setCookie(organizationCookiesKey, JSON.stringify({...organization, token: token}));
            window.location.replace(routes.organization.dashboard);
        } catch (e) {
            console.error("An error occurred while connecting to the project:", e);
            toast.error("An error occurred while connecting to the project");
        }
    }


    const themeColor = colorPresets.default;

    const onOrganizationSelect = (organization: any) => {
        setCookie(organizationCookiesKey, JSON.stringify(organization))
        window.location.replace(routes.project.dashboard)
    }


    const cardClass: string = cn(
        "group hover:shadow transition duration-150 ease-in-out border hover:border-gray-300",
        "dark:hover:border-gray-800 dark:border dark:border-gray-600 w-full h-full rounded-2xl overflow-hidden",
        "h-[90px]"
    )

    const cardImageClass = cn(
        "h-full w-[90px] bg-gray-50 rounded overflow-hidden",
        "flex items-center justify-center text-xl");

    return (
        <div className="container mx-auto h-full mb-10">
            <div className="h-full flex flex-col">
                <BlockTitle
                    title="Connectez-vous à un établissement"
                    description="Veuillez sélectionner un des vos établissement !"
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
                                    <div className="flex flex-col items-start">
                                        <div
                                            className="group-hover:text-black group-hover:dark:text-white font-bold leading-none">
                                            Ajouter
                                        </div>
                                        <div
                                            className="group-hover:text-black group-hover:dark:text-white group-dark:hover:text-white text-xs">
                                            Vous pouvez créer un établissement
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
