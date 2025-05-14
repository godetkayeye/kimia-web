'use client';

import {Flex, Input} from "rizzui";
import {PiMagnifyingGlassBold} from "react-icons/pi";
import GoalView from "@shared//goal/overview/GoalView.tsx";
import {useEffect, useState} from "react";
import {HiOutlineClipboardList} from "react-icons/hi";

export default function Overview(
    {
        className,
        data = [],
        isWithFilter = true,
        isLoading = false,
        error
    }:
        {
            className?: string,
            data: object[],
            isWithFilter: boolean,
            isLoading: boolean,
            error: any
        }) {

    const [filterText, setFilterText] = useState<string>("")
    const [filteredData, setFilteredData] = useState([])

    useEffect(() => {
        if (filterText) {
            const tokens = filterText.toLowerCase().split(/\s+/);
            setFilteredData(
                data?.filter((value: any) =>
                    tokens.every((token) => value?.label?.toLowerCase().includes(token))
                )
            );
        } else {
            setFilteredData(data);
        }
    }, [data, filterText]);

    return (
        <div className={className}>
            <Flex align="center" justify="between" className="mb-4 gap-0">
                <Flex align="center" className="w-auto flex-wrap">
                    <Input
                        type="search"
                        placeholder="Rechercher un objectif ..."
                        inputClassName="h-9"
                        value={filterText}
                        onClear={() => setFilterText("")}
                        onChange={(e: any) => setFilterText(e.target?.value)}
                        clearable={true}
                        prefix={<PiMagnifyingGlassBold className="h-4 w-4"/>}
                    />
                </Flex>
            </Flex>

            <div className={"grid lg:grid-cols-2 md:grid-cols-1 gap-4"}>
                {filteredData?.map((value: any) => (
                    <div key={value?.id}>
                        <GoalView goal={value}/>
                    </div>
                ))}
            </div>

            {filteredData?.length == 0 && (
                <div className={"text-sm flex items-center flex-col w-full space-y-5 mt-14"}>
                    <div className={"p-5 bg-blue-50 rounded-full"}>
                        <HiOutlineClipboardList size={180}/>
                    </div>
                    <p className={"text-center"}>Aucun objectif trouvé</p>
                </div>
            )}

        </div>
    );
}
