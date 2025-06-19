import { useRouter } from 'next/navigation'
import { routes } from '@core/config/routes'
import { Organization, OrganizationDefault } from '@core/types/organization'
import { Department } from '@core/types/department'
import {
    useConnectOrganizationMutation,
    useConnectOrganizationBySlugMutation
} from '@core/services/organizationQuery'
import { getCookie, setCookie } from 'cookies-next'
import { currentCurrencyKey, currentDepartmentKey, organizationCookiesKey } from '@core/config/constants'
import currentOrganization from '@core/services/organization'
import { useEffect, useState } from 'react'
import { applyTheme } from '@core/utils/theme-utils'
import useAuth from './use-auth'
import { Currency } from '@core/types/currency'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { selectCurrency, selectDepartment } from '@/store/selections'

interface UseOrganizationReturn {
    organization?: Organization
    isOrganizationAuthenticated: boolean
    isOwner: boolean
    isPremium: boolean
    isSuper: boolean
    organizationDefault: OrganizationDefault
    canManageMembers: boolean
    canManageSettings: boolean
    canViewFinancials: boolean
    disconnectOrganization: () => Promise<void>
    switchOrganization: (organizationId: string) => Promise<void>
    connectToOrganization: (organizationId: string) => Promise<void>
    connectBySlug: (slug: string) => Promise<void>
    hasPermission: (permission: string | string[]) => boolean
    hasAnyPermission: (permissions: string[]) => boolean
    hasAllPermissions: (permissions: string[]) => boolean
    theme?: Organization['theme']
    isLoading: boolean
    currentCurrency: Currency | undefined
    currentDepartment: Department | undefined
    setCurrentDepartment: (department: Department) => void
}

function useOrganization(): UseOrganizationReturn {
    const router = useRouter()
    const dispatch = useDispatch()
    const { hasPermission, hasAnyPermission, hasAllPermissions } = useAuth()
    const [isLoading, setIsLoading] = useState(true)
    const [localOrganization, setLocalOrganization] = useState<Organization | undefined>(currentOrganization)

    const [connectOrganization, { isLoading: isConnectLoading }] = useConnectOrganizationMutation()
    const [connectOrganizationBySlug, { isLoading: isConnectBySlugLoading }] = useConnectOrganizationBySlugMutation()

    // Récupérer la devise et le département courants depuis Redux
    const currentCurrency = useSelector((state: RootState) => state.selections.currentCurrency)
    const currentDepartment = useSelector((state: RootState) => state.selections.selectedDepartment)

    // Fonction pour définir le département courant
    const setCurrentDepartment = (department: Department) => {
        dispatch(selectDepartment(department))
        
        // Sauvegarder dans localStorage pour persistance
        if (typeof window !== 'undefined') {
            localStorage.setItem(currentDepartmentKey, JSON.stringify(department))
        }
    }

    const loadOrganization = () => {
        setIsLoading(true)
        try {
            if (!localOrganization && typeof window !== 'undefined') {
                const orgCookie = getCookie(organizationCookiesKey)
                if (orgCookie) {
                    const parsedOrg = JSON.parse(orgCookie.toString()) as Organization
                    setLocalOrganization(parsedOrg)

                    // Appliquer le thème si disponible
                    if (parsedOrg?.isPremium && parsedOrg?.theme) {
                        applyTheme(parsedOrg.theme)
                    }

                    // Définir la devise de l'organisation comme devise courante si disponible
                    if (parsedOrg?.currency) {
                        dispatch(selectCurrency(parsedOrg.currency))
                        // Sauvegarder dans localStorage pour persistance
                        localStorage.setItem(currentCurrencyKey, JSON.stringify(parsedOrg.currency))
                    }
                }
            }
        } catch (error) {
            console.error('Error loading organization from cookies:', error)
        } finally {
            setIsLoading(false)
        }
    }

    // Effet pour récupérer l'organisation depuis les cookies si elle n'est pas disponible
    useEffect(() => {
        loadOrganization()

        // Écouter les changements de cookies pour l'organisation
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === organizationCookiesKey) {
                loadOrganization()
            }
        }

        window.addEventListener('storage', handleStorageChange)
        return () => window.removeEventListener('storage', handleStorageChange)
    }, [localOrganization, dispatch])

    // Effet pour charger la devise depuis localStorage si elle n'est pas définie
    useEffect(() => {
        if (!currentCurrency && typeof window !== 'undefined') {
            try {
                const savedCurrency = localStorage.getItem(currentCurrencyKey)
                if (savedCurrency) {
                    const parsedCurrency = JSON.parse(savedCurrency) as Currency
                    dispatch(selectCurrency(parsedCurrency))
                } else if (localOrganization?.currency) {
                    // Si pas de devise sauvegardée mais l'organisation a une devise par défaut
                    dispatch(selectCurrency(localOrganization.currency))
                    localStorage.setItem(currentCurrencyKey, JSON.stringify(localOrganization.currency))
                }
            } catch (error) {
                console.error('Error loading currency from localStorage:', error)
            }
        }
    }, [currentCurrency, localOrganization])

    // Appliquer le thème de l'organisation si disponible
    useEffect(() => {
        if (localOrganization?.isPremium && localOrganization?.theme) {
            applyTheme(localOrganization.theme)
        }
    }, [localOrganization])

    const organization = localOrganization || currentOrganization

    const organizationDefault = organization?.isPremium || organization?.isSuper ? organization : {
        name: process.env.NEXT_PUBLIC_APP_NAME,
        shortName: process.env.NEXT_PUBLIC_APP_SHORT_NAME,
        description: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
        isPremium: false,
        isSuper: false
    } as OrganizationDefault

    const disconnectOrganization = async () => {
        try {
            setCookie(organizationCookiesKey, '', { maxAge: 0 })
            setLocalOrganization(undefined)

            // Nettoyer la devise courante lors de la déconnexion
            dispatch(selectCurrency(undefined))
            if (typeof window !== 'undefined') {
                localStorage.removeItem(currentCurrencyKey)
                localStorage.removeItem(currentDepartmentKey)
            }

            router.push(routes.self.index)
            window.location.reload()
        } catch (error) {
            console.error('Failed to disconnect from organization:', error)
            throw error
        }
    }

    const connectToOrganization = async (organizationId: string) => {
        try {
            setIsLoading(true)
            const response = await connectOrganization({ organizationId }).unwrap()
            const { token, organization } = response

            const orgWithToken = { ...organization, token }
            setCookie(organizationCookiesKey, JSON.stringify(orgWithToken))
            setLocalOrganization(orgWithToken)

            // Définir la devise de l'organisation comme devise courante
            if (organization?.currency) {
                dispatch(selectCurrency(organization.currency))
                if (typeof window !== 'undefined') {
                    localStorage.setItem(currentCurrencyKey, JSON.stringify(organization.currency))
                }
            }

            router.push(routes.organizations.dashboard)
            window.location.reload()
        } catch (error) {
            console.error('Failed to connect to organization:', error)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const connectBySlug = async (slug: string) => {
        try {
            setIsLoading(true)
            const { token, organization } = await connectOrganizationBySlug(slug).unwrap()

            const orgWithToken = { ...organization, token }
            setCookie(organizationCookiesKey, JSON.stringify(orgWithToken))
            setLocalOrganization(orgWithToken)

            // Définir la devise de l'organisation comme devise courante
            if (organization?.currency) {
                dispatch(selectCurrency(organization.currency))
                if (typeof window !== 'undefined') {
                    localStorage.setItem(currentCurrencyKey, JSON.stringify(organization.currency))
                }
            }

            console.log('Connected to organization by slug:', orgWithToken)
            router.push(routes.organizations.dashboard)
        } catch (error) {
            console.error('Failed to connect to organization by slug:', error)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const switchOrganization = async (organizationId: string) => {
        try {
            setIsLoading(true)
            await disconnectOrganization()
            await connectToOrganization(organizationId)
        } catch (error) {
            console.error('Failed to switch organization:', error)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    // Role-based checks
    const isOwner = hasPermission('ROLE_OWNER')

    // Permission-based capabilities
    const canManageMembers = hasPermission('MANAGE_MEMBERS')
    const canManageSettings = hasPermission('MANAGE_SETTINGS')
    const canViewFinancials = hasPermission('VIEW_FINANCIALS')

    // Effet pour charger le département depuis localStorage si nécessaire
    useEffect(() => {
        if (!currentDepartment && !isLoading) {
            try {
                // Récupérer les départements accessibles
                const accessibleDepartments = localOrganization.departments.filter(dept => dept.isActive !== false) || []

                if (accessibleDepartments.length > 0) {
                    // Essayer de charger depuis localStorage
                    const savedDepartment = localStorage.getItem(currentDepartmentKey)
                    if (savedDepartment) {
                        const parsedDepartment = JSON.parse(savedDepartment) as Department
                        
                        // Vérifier si le département sauvegardé est accessible
                        const isValidDepartment = accessibleDepartments.some(
                            dept => dept.id === parsedDepartment.id
                        )
                        
                        if (isValidDepartment) {
                            dispatch(selectDepartment(parsedDepartment))
                        } else {
                            // Si non accessible, utiliser le premier département disponible
                            dispatch(selectDepartment(accessibleDepartments[0]))
                            localStorage.setItem(currentDepartmentKey, JSON.stringify(accessibleDepartments[0]))
                        }
                    } else {
                        // Si pas de département sauvegardé, utiliser le premier disponible
                        dispatch(selectDepartment(accessibleDepartments[0]))
                        localStorage.setItem(currentDepartmentKey, JSON.stringify(accessibleDepartments[0]))
                    }
                }
            } catch (error) {
                console.error('Error loading department from localStorage:', error)
            }
        }
    }, [localOrganization, isLoading, currentDepartment, dispatch])

    return {
        organization,
        isOrganizationAuthenticated: !!organization?.token,
        isOwner,
        isPremium: organization?.isPremium ?? false,
        isSuper: organization?.isSuper ?? false,
        organizationDefault,
        canManageMembers,
        canManageSettings,
        canViewFinancials,
        switchOrganization,
        disconnectOrganization,
        connectToOrganization,
        connectBySlug,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        theme: organization?.theme,
        isLoading: isLoading || isConnectLoading || isConnectBySlugLoading,
        currentCurrency,
        currentDepartment,
        setCurrentDepartment
    }
}

export default useOrganization
