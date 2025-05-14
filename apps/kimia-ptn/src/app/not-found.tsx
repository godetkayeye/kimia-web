import Link from 'next/link';
import Image from 'next/image';
import { Title, Button } from 'rizzui';
import { PiHouseLineBold } from 'react-icons/pi';
import { siteConfig } from '@/config/site.config';
import NotFoundImg from '@public/not-found.png';
import {routes} from "@/config/routes.ts";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex grow items-center px-6 xl:px-10">
        <div className="mx-auto text-center">
          <Link href="/" className="mx-auto">
            <Image
                src={siteConfig.logo}
                alt={siteConfig.title}
                className="w-52 mx-auto"
                priority
            />
          </Link>
          <Title
            as="h1"
            className="text-[22px] font-bold leading-normal text-black dark:text-gray-1000 lg:text-3xl"
          >
            Sorry, the page not found
          </Title>
          <p className="mt-3 text-sm leading-loose text-black dark:text-gray-500 lg:mt-6 lg:text-base lg:leading-loose">
            We have been spending long hours in order to launch our new website.
          </p>
          <Link href={routes.dashboard}>
            <Button
              as="span"
              size="xl"
              color="primary"
              className="mt-8 h-12 px-4 xl:h-14 xl:px-6"
            >
              <PiHouseLineBold className="mr-1.5 text-lg" />
              Retourner à l&#39;application
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
