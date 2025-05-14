'use client';

import Link from 'next/link';
import cn from '@core/utils/class-names';
import Image from 'next/image';
import SimpleBar from '@core/ui/simplebar';
import {siteConfig} from '@/config/site.config';
import {HeliumSidebarMenu} from './helium-sidebar-menu';

export default function HeliumSidebar({className}: { className?: string }) {
    return (
        <aside
            className={cn(
                'fixed bottom-0 start-0 z-50 h-full w-[284px] dark:bg-gray-100/50 xl:p-5 2xl:w-[308px]',
                className
            )}
        >
            <div className="h-full bg-primary p-1.5 px-1.5 dark:bg-gray-100/70 xl:rounded-2xl">
                <div
                    className="sticky mx-auto mb-5 flex items-center justify-center flex-col z-40 rounded-lg bg-gray-0/10 pt-3 dark:bg-gray-100/5 2xl:pt-2">
                    <Link
                        href={"/"}
                        aria-label="Site Logo"
                        className="text-gray-800 hover:text-gray-900"
                    >
                        <Image
                            src="/file.png"
                            alt={siteConfig.title}
                            width={100}
                            height={75}
                            priority
                        />
                    </Link>
                    <div
                        style={{
                            backgroundImage: "linear-gradient(to right, rgb(2, 121, 242) 0px, rgb(2, 121, 242) 33%, rgb(235, 203, 22) 33%, rgb(235, 203, 22) 66%, rgb(195, 16, 32) 66%, rgb(195, 16, 32) 100%)",
                        }}
                        className="h-1 w-full mt-3 mx-auto rounded-xl"
                    ></div>
                </div>

                <SimpleBar className="h-[calc(100%-80px)]">
                    <HeliumSidebarMenu/>
                </SimpleBar>
            </div>
        </aside>
    );
}
