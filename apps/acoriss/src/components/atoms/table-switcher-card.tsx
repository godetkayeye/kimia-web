"use client"

import {useGetDepartmentsQuery} from "@/services/departmentsQuery"
import {AppDispatch, RootState} from "@/store"
import {selectTable} from "@/store/quick-cart/cartSlice"
import cn from "@core/utils/class-names"
import {Department} from "@/types"
import {useMemo} from "react"
import {PiPicnicTableBold} from "react-icons/pi"
import {useDispatch, useSelector} from "react-redux"
import {Select} from "rizzui"

export default function TableSwitcher() {
    const {data, isLoading} = useGetDepartmentsQuery({})
    const {table}: { table?: string } = useSelector((state: RootState) => state.cartReducer.cart)
    const dispatch = useDispatch<AppDispatch>()

    const departments = (data as Department[] ?? []).filter(d => d.isBookable).map(t => ({
        value: t.id.toString(),
        label: t.name
    }))
    const selectedDepartment = useMemo(() => {
        return departments.find((d: any) => d.value.toString() == table)
    }, [table, departments])

    if (isLoading) {
        return (
            <div className="w-[300px] h-[80px] bg-gray-200 animate-pulse rounded-xl"></div>
        )
    }

    return (
        <div
            className={cn(
                'w-full rounded-[10px] min-w-[300px] h-[80px] border border-gray-300 px-5 py-2 @container',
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
