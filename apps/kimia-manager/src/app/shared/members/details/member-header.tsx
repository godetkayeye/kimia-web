'use client';

import Image from 'next/image';
import {useState} from 'react';
import {Button, Title, Text, Badge} from 'rizzui';
import cn from '@core/utils/class-names';
import {PiArrowLeft, PiChatCircleText, PiUsers} from 'react-icons/pi';
import {useLayout} from '@/layouts/use-layout';
import {LAYOUT_OPTIONS} from '@core/config/enums';
import {useBerylliumSidebars} from '@/layouts/beryllium/beryllium-utils';
import {Member} from "@core/types/member";
import {useRouter} from "next/navigation";

export default function MemberHeader({member}: { member?: Member }) {
    const {layout} = useLayout();
    const {expandedLeft} = useBerylliumSidebars();
    const [follow, setFollow] = useState(false);
    const router = useRouter();

    return (
        <div
            className={cn(
                layout === LAYOUT_OPTIONS.LITHIUM ? '3xl:-mt-4' : 'mt-0',
                layout === LAYOUT_OPTIONS.BORON && '-mt-[15px] 2xl:-mt-8'
            )}
        >
            <div
                className={cn(
                    '-mx-6 h-[150px] bg-gradient-to-r from-[#F8E1AF] to-[#F6CFCF] @5xl:h-[200px] 3xl:-mx-8 3xl:h-[250px] 4xl:-mx-10 4xl:h-[300px]',
                    layout === LAYOUT_OPTIONS.BERYLLIUM &&
                    (expandedLeft
                        ? 'xl:-me-8 3xl:-ms-5 4xl:-ms-4'
                        : 'xl:-me-8 4xl:-ms-6')
                )}
            />

            <div className="mx-auto w-full max-w-[1294px] @container @5xl:mt-0 @5xl:pt-4 sm:flex sm:justify-between">
                <div className="flex h-auto gap-4 @5xl:gap-6">
                    <div>
                        <div
                            className="relative -top-1/3 aspect-square w-[110px] overflow-hidden rounded-full border-4 border-white bg-white shadow-profilePic @2xl:w-[130px] @5xl:-top-2/3 @5xl:w-[150px] md:border-[6px] 3xl:w-[200px]">
                            <Image
                                src={member?.photo?.contentUrl || ""}
                                alt={member?.fullName || ""}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw"
                                className="aspect-auto"
                            />
                        </div>
                    </div>
                    <div className="pt-2.5">
                        <div className={"flex gap-3"}>
                            <Button
                                variant="outline"
                                onClick={() => router.back()}
                            >
                                <PiArrowLeft className="h-4 w-4"/>
                            </Button>
                            <div>
                                <Title
                                    as="h1"
                                    className="text-lg font-bold capitalize leading-normal text-gray-900 @3xl:!text-xl 3xl:text-2xl"
                                >
                                    {member?.fullName || ""}
                                </Title>
                                <Text className="text-xs text-gray-500 @3xl:text-sm 3xl:text-base">
                                    @{member?.fullName ? member.fullName.replace(/\s/g, ".").toLowerCase() : ""}
                                </Text>
                            </div>
                        </div>
                        <ul className="mt-0 flex flex-wrap items-center gap-2 text-xs @3xl:mt-1 @3xl:gap-5 @3xl:text-base 3xl:text-sm">
                            <li className="flex items-center text-sm">
                                <span className="text-gray-900">Profile :</span>
                                <span className="ms-1.5 text-gray-500">
                                    {
                                        member?.profile?.label ||
                                        <Text className="text-red-500">pas de profile</Text>
                                    }
                                </span>
                            </li>
                            <li className="flex items-center">
                                <Badge
                                    color={member?.isActive ? 'success' : 'danger'}
                                    className="px-3 py-1"
                                >
                                    {member?.isActive ? 'Actif' : 'Inactif'}
                                </Badge>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="grid grid-cols-2 pt-3 @3xl:pt-4">
                    <Button variant="outline" className="font-500 text-gray-900">
                        <PiChatCircleText className="h-auto w-[18px]"/>
                        <span className="ms-1.5 inline-block">Message</span>
                    </Button>
                    <Button
                        color="primary"
                        className="font-500 ms-3.5 text-white"
                        onClick={() => setFollow(!follow)}
                    >
                        <PiUsers className="h-auto w-[18px]"/>
                        {follow ? (
                            <span className="ms-1.5 inline-block">Following</span>
                        ) : (
                            <span className="ms-1.5 inline-block">Follow</span>
                        )}
                    </Button>
                </div>
            </div>
        </div>
    );
}
