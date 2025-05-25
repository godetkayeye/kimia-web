"use client"

import {Department} from "@core/types/department"
import cn from "@core/utils/class-names"
import {useMemo} from "react"
import {PiPicnicTableBold} from "react-icons/pi"
import {useDispatch, useSelector} from "react-redux"
import {Select} from "rizzui"
import {AppDispatch, RootState} from "@core/store";
import {selectTable} from "@/store/cart";
import {useGetDepartmentsQuery} from "@core/services/departmentQuery";

export default function TableSwitcher() {
    const {data, isLoading} = useGetDepartmentsQuery()
    const dispatch = useDispatch<AppDispatch>()

    // Accès à l'état du panier pour récupérer la table sélectionnée
    const table = useSelector((state: RootState) => state.cart?.meta?.table as string | undefined);

    // Filtrer uniquement les départements réservables
    const departments = (data as Department[] ?? []).filter(d => d.isBookable).map(t => ({
        value: t.id.toString(),
        label: t.name
    }))

    // Trouver le département sélectionné
    const selectedDepartment = useMemo(() => {
        return departments.find((d: any) => d.value.toString() === table)
    }, [table, departments])

    if (isLoading) {
        return (
            <div className="w-[300px] h-[80px] bg-gray-200 animate-pulse rounded-xl"></div>
        )
    }

    return (
        <div
            className={cn(
                'flex flex-col gap-4 rounded-xl border border-gray-200 p-5 dark:border-gray-700 lg:p-6'
            )}
        >
            <div className="flex items-center gap-5">
                <span
                    style={{backgroundColor: "#0070F3"}}
                    className={cn(
                        'flex rounded-[14px] p-2.5 text-gray-0 dark:text-gray-900'
                    )}
                >
                    <PiPicnicTableBold className="h-auto w-[30px]"/>
                </span>
                <div className="space-y-2">
                    <div className="w-full flex flex-col">
                        <Select
                            options={departments}
                            value={selectedDepartment}
                            onChange={(e) => {
                                dispatch(selectTable((e as any)?.value.toString()))
                            }}
                            clearable
                            onClear={() => dispatch(selectTable(undefined))}
                            placeholder="Sélectionner"
                            label="Table du client"
                            className={'w-full border-none outline-none focus:outline-none'}
                            selectClassName="border-none outline-none focus:outline-none"
                            dropdownClassName="border-none outline-none focus:outline-none"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}