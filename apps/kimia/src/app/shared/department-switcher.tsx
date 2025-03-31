"use client"

import { useGetDepartmentsQuery } from "@/services/departmentsQuery"
import { AppDispatch, RootState } from "@/store"
import { Department } from "@/types"
import { useDispatch, useSelector } from "react-redux"
import { Select } from "rizzui";
import cn from "@/utils/class-names.ts";
import React, { useState } from "react";
import { selectDepartment } from "@/store/departments"

export default function DepartmentSwitcher() {
  const { data: departments, isLoading } = useGetDepartmentsQuery({})
  const department: Department | null = useSelector((state: RootState) => state.departmentsReducer.current)
  const dispatch = useDispatch<AppDispatch>()

  const [selectedOptions, setSelectedOptions] = useState({
    value: department?.id,
    label: department?.name,
  });

  const handleChange = (selected: any) => {
    setSelectedOptions(selected);
    dispatch(selectDepartment(departments.find((department: any) => department.id == parseInt(selected.id))))
  };

  if (isLoading) {
    return (
      <div className="w-full h-10 bg-slate-300 rounded-md animate-pulse"></div>
    )
  }

  const transformedOptions = departments.map((department: any) => ({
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
      dropdownClassName="w-auto"
      selectClassName={cn(
        "w-auto h-[34px] md:h-9 ring-0 border-none shadow backdrop-blur-md dark:bg-gray-100",
      )}
    />
  )
}
