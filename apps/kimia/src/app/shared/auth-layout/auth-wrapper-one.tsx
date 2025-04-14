"use client";

import {Link} from "@/i18n/routing";
import {Button, Text, Title} from "rizzui";
import {PiAppleLogo} from "react-icons/pi";
import {FcGoogle} from "react-icons/fc";
import OrSeparation from "./or-separation";
import toast from "react-hot-toast";
import {useTranslations} from "next-intl";
import Logo from "@/components/logo.tsx";
import Image from "next/image";
import {Swiper, SwiperSlide} from "@/ui/carousel/carousel.tsx";
import 'swiper/css';
import {useCallback, useEffect} from "react";
import useHostResolver from "@/hooks/useHostResolver.ts";
import {useConnectOrganizationBySlugMutation} from "@/services/organizationQuery.ts";
import {useIsMounted} from "@/hooks/use-is-mounted.ts";
import {Autoplay} from "swiper/modules";

export default function AuthWrapperOne(
  {
    children,
    title,
    isSocialLoginActive = false,
  }: {
    children: React.ReactNode;
    title: React.ReactNode;
    isSocialLoginActive?: boolean;
  }) {
  const t = useTranslations("auth");
  const isMounted = useIsMounted();
  const { organizationSlug } = useHostResolver();
  const [connectOrganizationBySlug, { isLoading }] = useConnectOrganizationBySlugMutation();

  const slides = [
    '/bg/bg-slide-1.jpg',
    '/bg/bg-slide-2.jpg',
    '/bg/bg-slide-3.jpg',
  ];


  const checkOrganization = useCallback(async () => {
    try {
      return await connectOrganizationBySlug(organizationSlug).unwrap()
    } catch (err) {
    }
  }, [ organizationSlug, connectOrganizationBySlug])

  useEffect(() => {
    if (organizationSlug && isMounted) {
      checkOrganization().then()
    }
  }, [checkOrganization, organizationSlug, isMounted]);

  function handleSignIn() {
    toast.error(
      <Text>
        {t("auth-demo-text")}{" "}
        <Text
          as="b"
          className="font-semibold text-gray-900"
        >
          {t("auth-sign-in")}
        </Text>{" "}
        {t("auth-button-to-login")}
      </Text>
    );
  }

  return (
    <>
      <div
          className="min-h-screen justify-between gap-x-8 px-4 py-8 pt-10 md:pt-12 lg:flex lg:p-6 xl:gap-x-10 xl:p-7 2xl:p-10 2xl:pt-10">
        <div className="flex w-full items-center justify-center lg:w-5/12 2xl:justify-end 2xl:pe-24">
          <div
              className=" w-full max-w-sm md:max-w-md lg:py-7 lg:ps-3 lg:pt-16 2xl:w-[630px] 2xl:max-w-none 2xl:ps-20 2xl:pt-7">
            <div
                className="flex flex-col items-center mb-7 px-6 pt-3 text-center md:pt-0 lg:px-0 lg:text-start xl:mb-8 2xl:mb-10">
              <Link
                  href={"/"}
                  className="mb-6 xl:mb-8 text-center"
              >
                <Logo/>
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
                        onClick={() =>
                            handleSignIn()
                        }
                        className="h-11 w-full"
                    >
                      <PiAppleLogo className="me-2 h-4 w-4 shrink-0"/>
                      <span className="truncate">{t("auth-sign-in-with-apple")}</span>
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() =>
                            handleSignIn()
                        }
                        className="h-11 w-full"
                    >
                      <FcGoogle className="me-2 h-4 w-4 shrink-0"/>
                      <span className="truncate">{t("auth-sign-in-with-google")}</span>
                    </Button>
                  </div>
                  <OrSeparation
                      title="OR"
                      className="mb-5 2xl:mb-7"
                      isCenter
                  />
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
