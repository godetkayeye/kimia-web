'use client';

import {Title} from 'rizzui';
import SimpleBar from '@core/ui/simplebar';
import {Card} from '@/app/shared/file/manager/file-grid/grid';
import {useGetProjectsQuery} from "@/services/projectQuery.ts";

export default function RecentProjects({className}: { className?: string }) {
    const {data, isLoading} = useGetProjectsQuery({});

    return (
        <div className={className}>
            <div className="col-span-full mb-3 flex items-center justify-between 2xl:mb-5">
                <Title as="h3" className="text-lg font-semibold xl:text-xl">
                    Mes projets
                </Title>
            </div>

            <SimpleBar>
                <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                    {!isLoading && data && data.length > 0 ? (
                        data.map((item: any) => (
                            <Card
                                key={item.id}
                                item={item}
                                className="hover:-translate-y-0 hover:shadow-none"
                            />
                        ))
                    ) : (
                        [...Array(4)].map((_, idx) => (
                            <div
                                key={idx}
                                className="h-[150px] bg-gray-200 animate-pulse rounded-md"
                            />
                        ))
                    )}
                </div>
            </SimpleBar>
        </div>
    );
}