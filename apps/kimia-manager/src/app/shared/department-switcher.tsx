"use client"

import { useGetDepartmentsQuery } from "@core/services/departmentQuery"
import { Department } from "@core/types/department"
import { Select } from "rizzui"
import cn from "@core/utils/class-names"
import React, { useState, useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@/store"
import { selectDepartment } from "@/store/selections"
import useAuth from "@/hooks/use-auth"
import useMember from '@/hooks/use-member'
import { currentDepartmentKey } from '@core/config/constants'

export default function DepartmentSwitcher() {
  const { data: departments = [], isLoading } = useGetDepartmentsQuery()
  const currentDepartment = useSelector((state: RootState) => state.selections.selectedDepartment)
  const dispatch = useDispatch()
  const { hasRole, isAdmin, isSuperAdmin } = useAuth()
    const { member } = useMember()

  // Filtrer les départements en fonction des rôles de l'utilisateur
  const filteredDepartments = useMemo(() => {
    return departments.filter((department: Department) => {
      if (isAdmin || isSuperAdmin) {
        return true
      }

      // Si l'utilisateur a un département assigné, vérifier si c'est le sien
      if (member?.department?.id) {
        return department.id === member.department.id
      }

      return false
    })
  }, [departments, hasRole, member])

  // Transformer les départements filtrés en options pour le sélecteur
  const transformedOptions = useMemo(() => {
    return filteredDepartments.map((department: Department) => ({
      value: department.id,
      label: department.name
    }))
  }, [filteredDepartments])

  // Déterminer l'option sélectionnée basée sur le département actuel
  const selectedOption = useMemo(() => ({
    value: currentDepartment?.id,
    label: currentDepartment?.name,
  }), [currentDepartment])

  // Gérer le changement de département
  const handleChange = (selected: { value: string | number, label: string }) => {
    const selectedDepartment = departments.find(
      (dept: Department) => dept.id === selected.value
    )
    if (selectedDepartment) {
      dispatch(selectDepartment(selectedDepartment))
      
      // Sauvegarder dans localStorage pour persistance
      if (typeof window !== 'undefined') {
        localStorage.setItem(currentDepartmentKey, JSON.stringify(selectedDepartment))
      }
    }
  }

  if (isLoading) {
    return (
      <div className="w-full h-10 bg-slate-300 rounded-md animate-pulse"></div>
    )
  }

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
      value={selectedOption}
      onChange={handleChange}
      dropdownClassName="w-auto"
      selectClassName={cn(
        "w-auto h-[34px] md:h-9 ring-0 border-none shadow backdrop-blur-md dark:bg-gray-100",
      )}
    />
  )
}