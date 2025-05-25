import {useEffect, useState, useCallback} from "react";
import useOrganization from "./use-organization";
import {getCookie} from "cookies-next";
import {organizationCookiesKey} from "@core/config/constants";

interface UseHostResolverReturn {
    domain: string;
    organizationSlug: string;
    checkOrganization: () => Promise<void>;
    isLoading: boolean;
    error?: any;
    hasChecked: boolean;
}

export default function useHostResolver(): UseHostResolverReturn {
    const [domain, setDomain] = useState<string>('');
    const [organizationSlug, setOrganizationSlug] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<any>(null);
    const [hasChecked, setHasChecked] = useState(false);
    const {connectBySlug} = useOrganization();

    useEffect(() => {
        if (typeof window === 'undefined') return;

        const {host, protocol} = window.location;
        const hostWithoutPort = host.split(':')[0];
        const fullDomain = `${protocol}//${host}`;
        setDomain(fullDomain);

        const parts = hostWithoutPort.split('.');
        const isLocalhost = hostWithoutPort.includes('localhost') || hostWithoutPort.includes('127.0.0.1');
        const isSubdomain = parts.length > 2;

        if (!isLocalhost && isSubdomain) {
            // Pour les sous-domaines comme: company.kimia.pro
            if (parts[1] === "kimia") {
                setOrganizationSlug(parts[0]);
            }
        } else if (!isLocalhost && parts.length === 2) {
            // Pour les domaines comme: company.pro
            if (parts[0] !== "kimia") {
                setOrganizationSlug(parts[0]);
                console.log('Organization slug:', parts[0]);
            }
        }
        else {
            console.log('Not a subdomain or localhost:', hostWithoutPort);
            setOrganizationSlug(parts[0]);
        }
    }, []);

    const checkOrganization = useCallback(async (): Promise<void> => {
        const organizationCookie = getCookie(organizationCookiesKey);
        if (!organizationSlug || hasChecked || organizationCookie) return;

        setIsLoading(true);
        setError(null);
        try {
            await connectBySlug(organizationSlug);
            console.log('Connected to organization:', organizationSlug);
            setHasChecked(true);
        } catch (err) {
            console.error('Failed to connect organization:', err);
            setError(err);
        } finally {
            setIsLoading(false);
        }
    }, [organizationSlug, connectBySlug, hasChecked]);

    return {
        domain,
        organizationSlug,
        checkOrganization,
        isLoading,
        error,
        hasChecked
    };
}