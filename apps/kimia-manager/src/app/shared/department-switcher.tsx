"use client"

import { useGetDepartmentsQuery } from "@core/services/departmentQuery"
import { Department } from "@core/types/department"
import { Select } from "rizzui"
import cn from "@core/utils/class-names"
import React, { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@/store"
import {selectDepartment} from "@/store/selections";

export default function DepartmentSwitcher() {
  const { data: departments = [], isLoading } = useGetDepartmentsQuery()
  const currentDepartment = useSelector((state: RootState) => state.selections.selectedDepartment)
  const dispatch = useDispatch()
  //const { user, hasRole } = useAuth()

  const [selectedOptions, setSelectedOptions] = useState<{
    value: string | number | undefined
    label: string | undefined
  }>({
    value: currentDepartment?.id,
    label: currentDepartment?.name,
  })

  useEffect(() => {
    if (currentDepartment) {
      setSelectedOptions({
        value: currentDepartment.id,
        label: currentDepartment.name,
      })
    }
  }, [currentDepartment])

  const handleChange = (selected: { value: string | number, label: string }) => {
    setSelectedOptions(selected)
    const selectedDepartment = departments.find(
      (dept: Department) => dept.id === selected.value
    )
    if (selectedDepartment) {
      dispatch(selectDepartment(selectedDepartment))
    }
  }

  if (isLoading) {
    return (
      <div className="w-full h-10 bg-slate-300 rounded-md animate-pulse"></div>
    )
  }

  // Filtrer les départements en fonction des rôles de l'utilisateur
  const filteredDepartments = departments.filter((department: Department) => {
    // Si l'utilisateur est admin ou super admin, il peut voir tous les départements
    /*if (hasRole(Role.ROLE_ADMIN) || hasRole(Role.ROLE_SUPER_ADMIN)) {
      return true
    }

    // Si l'utilisateur a un département assigné, vérifier si c'est le sien
    if (user?.department?.id) {
      return department.id === user.department.id
    }*/

    return false
  })

  const transformedOptions = filteredDepartments.map((department: Department) => ({
    value: department.id,
    label: department.name
  }))

  // Si l'utilisateur n'a accès qu'à un seul département, pas besoin d'afficher le sélecteur
  if (transformedOptions.length === 1) {
    return (
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
        {transformedOptions[0].label}
      </div>
    )
  }

  // Si l'utilisateur n'a accès à aucun département
  if (transformedOptions.length === 0) {
    return (
      <div className="text-sm font-medium text-gray-600 dark:text-gray-400">
        Aucun département assigné
      </div>
    )
  }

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