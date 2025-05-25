import {useRouter} from "next/navigation"
import {routes} from "@core/config/routes"
import { Organization, OrganizationDefault} from '@core/types/organization'
import {
    useConnectOrganizationMutation,
    useConnectOrganizationBySlugMutation
} from '@core/services/organizationQuery'
import {getCookie, setCookie} from 'cookies-next'
import {organizationCookiesKey} from '@core/config/constants'
import currentOrganization from "@core/services/organization"
import { useEffect, useState } from 'react'
import { applyTheme } from '@core/utils/theme-utils'
import useAuth from "./use-auth"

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
}

function useOrganization(): UseOrganizationReturn {
    const router = useRouter()
    const { hasPermission, hasAnyPermission, hasAllPermissions } = useAuth()
    const [isLoading, setIsLoading] = useState(true)
    const [localOrganization, setLocalOrganization] = useState<Organization | undefined>(currentOrganization)

    const [connectOrganization, { isLoading: isConnectLoading }] = useConnectOrganizationMutation()
    const [connectOrganizationBySlug, { isLoading: isConnectBySlugLoading }] = useConnectOrganizationBySlugMutation()
    
    // Effet pour récupérer l'organisation depuis les cookies si elle n'est pas disponible
    useEffect(() => {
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
                    }
                }
            } catch (error) {
                console.error('Error loading organization from cookies:', error)
            } finally {
                setIsLoading(false)
            }
        }
        
        loadOrganization()
        
        // Écouter les changements de cookies pour l'organisation
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === organizationCookiesKey) {
                loadOrganization()
            }
        }
        
        window.addEventListener('storage', handleStorageChange)
        return () => window.removeEventListener('storage', handleStorageChange)
    }, [localOrganization])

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
        isSuper: false,
    } as OrganizationDefault;

    const disconnectOrganization = async () => {
        try {
            setCookie(organizationCookiesKey, '', {maxAge: 0})
            setLocalOrganization(undefined)
            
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
            const response = await connectOrganization({organizationId}).unwrap()
            const {token, organization} = response
            
            const orgWithToken = {...organization, token}
            setCookie(organizationCookiesKey, JSON.stringify(orgWithToken))
            setLocalOrganization(orgWithToken)
            
            router.push(routes.organization.dashboard)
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
            const {token, organization} = await connectOrganizationBySlug(slug).unwrap()
            
            const orgWithToken = {...organization, token}
            setCookie(organizationCookiesKey, JSON.stringify(orgWithToken))
            setLocalOrganization(orgWithToken)
            
            router.push(routes.organization.dashboard)
            console.log('Connected to organization by slug:', orgWithToken)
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
        isLoading: isLoading || isConnectLoading || isConnectBySlugLoading
    }
}

export default useOrganization
