"use client";

import { useTranslations } from "next-intl";
import { Avatar, Title } from "rizzui";
import { HiPlus } from "react-icons/hi";
import { useColorPresets } from "@/layouts/settings/use-theme-color.ts";
import { MdOutlineHomeWork } from "react-icons/md";
import Image from "next/image";
import { useSession } from 'next-auth/react';
import { setCookie } from "cookies-next";
import { establishmentCookiesKey } from "@/config/constants";
import { routes } from "@/config/routes";
import cn from "@/utils/class-names.ts";
import { useGetEstablishmentsQuery } from "@/services/establishmentQuery";

export default function SelfPage() {
  return (
    <section>
      <Greeting />
      <UserEstablishments />
    </section>
  )
}

function Greeting() {
  const t = useTranslations("");
  const { data: session } = useSession();
  const user = session?.user

  const renderWelcomeMsg = (currentTime = new Date()) => {
    const currentHour = currentTime.getHours()
    const splitAfternoon = 12
    const splitEvening = 17

    if (currentHour >= splitAfternoon && currentHour <= splitEvening) {
      return 'welcome.greeting.afternoon'
    } else if (currentHour >= splitEvening) {
      return 'welcome.greeting.evening'
    }
    return 'welcome.greeting.morning'
  }

  return (
    <div className="text-center mb-10">
      <Avatar
        size={"xl"}
        className="border border-gray-100 bg-transparent"
        src={user?.image ?? undefined}
        name={""} />
      <Title as="h1" className="mb-2 mt-2">
        {t(renderWelcomeMsg(), { user: user?.name ?? "" })}
      </Title>
    </div>
  )
}

const UserEstablishments = () => {
  const { data: establishemenets, isLoading } = useGetEstablishmentsQuery({});
  const { colorPresets } = useColorPresets()


  const themeColor = colorPresets.default;

  const onEstablishmentSelect = (establishment: any) => {
    setCookie(establishmentCookiesKey, JSON.stringify(establishment))
    window.location.replace(routes.pos.index)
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
          title={'welcome.establishments.title'}
          description={'welcome.establishments.description'}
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
                  <HiPlus size={30} className={"mx-auto"} />
                </div>
                <div>
                  <div className="flex flex-col items-start">
                    <div className="group-hover:text-black group-hover:dark:text-white font-bold leading-none">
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
          {
            isLoading ? [...Array(11)].map(i => (
              <div className="w-full" key={i}>
                <div className={cn(
                  cardClass,
                  "rounded-md animate-pulse bg-gray-300"
                )} />
              </div>
            )) : (
              establishemenets?.map((establishment: any, key: number) => {
                return (
                  <div className="w-full" key={key.valueOf()}>
                    <button
                      type="button"
                      className={cardClass}
                      onClick={() => onEstablishmentSelect(establishment)}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={cardImageClass}>
                          {establishment.thumbnail?.name ? (
                            <Image
                              className=""
                              src={establishment.thumbnail.name}
                              width={90}
                              height={90}
                              alt={""}
                            />
                          ) : (
                            <MdOutlineHomeWork size={30} />
                          )}</div>
                        <div>
                          <div className="flex flex-col items-start">
                            <div
                              className="group-hover:text-black group-hover:dark:text-white font-bold leading-none">
                              {establishment.name}
                            </div>
                            <div
                              className="group-hover:text-black group-hover:dark:text-white group-dark:hover:text-white text-xs">
                              {establishment.slogan}
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                )
              })
            )
          }
        </div>
      </div>
    </div>
  )
}

const BlockTitle = ({ title, description }: { title: string, description: string }) => {
  const t = useTranslations()
  return (
    <div className="mb-8">
      <h5 className="mb-1">
        {t(title)}
      </h5>
      <p className="text-xs">
        {t(description)}
      </p>
    </div>
  )
}
