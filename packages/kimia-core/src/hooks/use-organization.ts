import {useRouter} from "next/navigation"
import {routes} from "@core/config/routes"
import { Organization, OrganizationDefault} from '@core/types/organization'
import {usePermissions} from './use-permissions'
import {
    useConnectOrganizationMutation,
    useConnectOrganizationBySlugMutation
} from '@core/services/organizationQuery'
import {getCookie, setCookie} from 'cookies-next'
import {organizationCookiesKey} from '@core/config/constants'
import currentOrganization from "@core/services/organization";
import { useEffect } from 'react';
import { applyTheme } from '@core/utils/theme-utils';

interface UseOrganizationReturn {
    organization?: Organization
    isOrganizationAuthenticated: boolean
    isAdmin: boolean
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
}

function useOrganization(): UseOrganizationReturn {
    const router = useRouter()
    const {hasPermission} = usePermissions()

    const [connectOrganization] = useConnectOrganizationMutation()
    const [connectOrganizationBySlug] = useConnectOrganizationBySlugMutation()
    const organization = currentOrganization

    const organizationDefault = organization?.isPremium || organization?.isSuper ? organization : {
        name: process.env.NEXT_PUBLIC_APP_NAME,
        shortName: process.env.NEXT_PUBLIC_APP_SHORT_NAME,
        description: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
        isPremium: false,
        isSuper: false,
    }

    // Appliquer le thème de l'organisation si disponible
    useEffect(() => {
        if (organization?.isPremium && organization?.theme) {
            applyTheme(organization.theme);
        }
    }, [organization]);

    const disconnectOrganization = async () => {
        try {
            setCookie(organizationCookiesKey, '', {maxAge: 0})

            router.push(routes.self.index)
            window.location.reload()
        } catch (error) {
            console.error('Failed to disconnect from organization:', error)
            throw error
        }
    }

    const connectToOrganization = async (organizationId: string) => {
        try {
            const response = await connectOrganization({organizationId}).unwrap()
            const {token, organization} = response
            setCookie(organizationCookiesKey, JSON.stringify({...organization, token}))
            router.push(routes.organization.dashboard)
            window.location.reload()
        } catch (error) {
            console.error('Failed to connect to organization:', error)
            throw error
        }
    }

    const connectBySlug = async (slug: string) => {
        try {
            const  {token, organization} = await connectOrganizationBySlug(slug).unwrap()
            setCookie(organizationCookiesKey, JSON.stringify({...organization, token}))
            router.push(routes.organization.dashboard)
            console.log('Connected to organization by slug:', JSON.parse(<string>getCookie(organizationCookiesKey)))
        } catch (error) {
            console.error('Failed to connect to organization by slug:', error)
            throw error
        }
    }

    const switchOrganization = async (organizationId: string) => {
        try {
            await disconnectOrganization()
            await connectToOrganization(organizationId)
        } catch (error) {
            console.error('Failed to switch organization:', error)
            throw error
        }
    }

    const hasAnyPermission = (permissions: string[]): boolean => {
        return permissions.some(permission => hasPermission(permission))
    }

    const hasAllPermissions = (permissions: string[]): boolean => {
        return permissions.every(permission => hasPermission(permission))
    }

    // Role-based checks
    const isAdmin = hasPermission('ROLE_ADMIN')
    const isOwner = hasPermission('ROLE_OWNER')

    // Permission-based capabilities
    const canManageMembers = hasPermission('MANAGE_MEMBERS')
    const canManageSettings = hasPermission('MANAGE_SETTINGS')
    const canViewFinancials = hasPermission('VIEW_FINANCIALS')

    return {
        organization,
        isOrganizationAuthenticated: !!organization?.token,
        isAdmin,
        isOwner,
        isPremium: organization?.isPremium,
        isSuper: organization?.isSuper,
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
        theme: organization?.theme
    }
}

export default useOrganization
