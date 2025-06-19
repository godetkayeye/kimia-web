import { useGetCurrentMemberQuery } from '@core/services/memberQuery'
import { Member } from '@core/types/member'
import { Department } from '@core/types/department'
import { useEffect, useMemo, useState } from 'react'
import useAuth from './use-auth'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { selectDepartment } from '@/store/selections'
import { currentDepartmentKey } from '@core/config/constants'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'

interface UseMemberReturn {
    member: Member | null;
    isLoading: boolean;
    error: any;
    departments: Department[];
    currentDepartment: Department | null;
    setCurrentDepartment: (department: Department) => void;
    canAccessDepartment: (departmentId: string) => boolean;
    refreshMember: () => void;
}

export default function useMember(): UseMemberReturn {
    const {
        data: member = null,
        isLoading,
        error,
        refetch
    } = useGetCurrentMemberQuery()

    const { isAdmin, isSuperAdmin } = useAuth()
    const dispatch = useDispatch()
    const currentDepartment = useSelector((state: RootState) => state.selections.selectedDepartment)
    const { data: departments = [], isLoading: isLoadingDepartments } = useGetDepartmentsQuery()

    // Effet pour initialiser le département courant
    useEffect(() => {
        if (!currentDepartment && departments.length > 0 && !isLoading && !isLoadingDepartments) {
            try {
                // Essayer de charger depuis localStorage
                const savedDepartment = localStorage.getItem(currentDepartmentKey)
                if (savedDepartment) {
                    const parsedDepartment = JSON.parse(savedDepartment) as Department

                    // Vérifier si le département sauvegardé est accessible
                    const isAccessible = isAdmin || isSuperAdmin ||
                        departments.some(dept => dept.id === parsedDepartment.id)

                    if (isAccessible) {
                        dispatch(selectDepartment(parsedDepartment))
                    } else {
                        // Si non accessible, utiliser le premier département disponible
                        dispatch(selectDepartment(departments[0]))
                        localStorage.setItem(currentDepartmentKey, JSON.stringify(departments[0]))
                    }
                } else {
                    if(member?.department) {
                        dispatch(selectDepartment(member.department))
                        localStorage.setItem(currentDepartmentKey, JSON.stringify(member.department))
                    }
                    else {
                        dispatch(selectDepartment(departments[0]))
                        localStorage.setItem(currentDepartmentKey, JSON.stringify(departments[0]))
                    }
                }
            } catch (error) {
                console.error('Error loading department from localStorage:', error)
            }
        }
    }, [departments, currentDepartment])

    // Fonction pour définir le département courant
    const setCurrentDepartment = (department: Department) => {
        dispatch(selectDepartment(department))

        // Sauvegarder dans localStorage
        if (typeof window !== 'undefined') {
            localStorage.setItem(currentDepartmentKey, JSON.stringify(department))
        }
    }

    // Fonction pour vérifier si un département est accessible
    const canAccessDepartment = (departmentId: string): boolean => {
        if (isAdmin || isSuperAdmin) return true

        return departments.some(dept => dept.id === departmentId)
    }

    // Fonction pour rafraîchir les données du membre
    const refreshMember = () => {
        refetch()
    }

    return {
        member,
        isLoading,
        error,
        departments,
        currentDepartment,
        setCurrentDepartment,
        canAccessDepartment,
        refreshMember
    }
}