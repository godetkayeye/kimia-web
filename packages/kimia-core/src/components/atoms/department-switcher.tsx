"use client"

import {useGetDepartmentsQuery} from "@core/services/departmentQuery.ts"
import {AppDispatch, RootState} from "@/store"
import {Department} from "@/types"
import {useDispatch, useSelector} from "react-redux"
import {Select} from "rizzui";
import React, {useState} from "react";
import {selectDepartment} from "@/store/departments"
import cn from "@core/utils/class-names"

export default function DepartmentSwitcher() {
    const {data: departments, isLoading} = useGetDepartmentsQuery({})
    const department: Department | null = useSelector((state: RootState) => state.departments.selected)
    const dispatch = useDispatch<AppDispatch>()

    const [selectedOptions, setSelectedOptions] = useState({
        value: department?.id,
        label: department?.name,
    });

    const handleChange = (selected: any) => {
        setSelectedOptions(selected);
        dispatch(selectDepartment(departments.find((department: any) => department.id == parseInt(selected.value))))
    };

    if (isLoading) {
        return (
            <div className="w-full h-10 bg-slate-300 rounded-md animate-pulse"></div>
        )
    }

    const transformedOptions = (departments as Department[]).filter(d => !d.isBookable).map((department: any) => ({
        value: department.id,
        label: department?.name
    }));

    return (
        <Select
            size="sm"
            className={cn("w-full")}
            placement="bottom-end"
            options={transformedOptions}
            value={selectedOptions}
            onChange={handleChange}
        />
    )
}
