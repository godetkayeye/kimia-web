import { useEffect, useState } from "react";
import { useConnectOrganizationBySlugMutation } from "@/services/organizationQuery";

interface UseHostResolverReturn {
  domain: string;
  organizationSlug: string;
  checkOrganization: () => Promise<void>;
  isLoading: boolean;
  error?: any;
}

export default function useHostResolver(): UseHostResolverReturn {
  const [domain, setDomain] = useState<string>('');
  const [organizationSlug, setOrganizationSlug] = useState<string>('');
  const [connectOrganizationBySlug, { isLoading, error }] = useConnectOrganizationBySlugMutation();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const { host, protocol } = window.location;
    const fullDomain = `${protocol}//${host}`;
    setDomain(fullDomain);

    const parts = host.split('.');
    const isSubdomain = parts.length > 2;
    
    if (isSubdomain && parts[1] !== "acoriss") {
      setOrganizationSlug(parts[0]);
    } else if (parts[0] !== "acoriss") {
      setOrganizationSlug(parts[0]);
    }
  }, []);

  const checkOrganization = async (): Promise<void> => {
    if (!organizationSlug) return;

    try {
      const response = await connectOrganizationBySlug(organizationSlug).unwrap();
      if (response) {
        // You might want to handle the response here
        // For example, store it in a state management solution
        console.log('Organization connected:', response);
      }
    } catch (err) {
      console.error('Failed to connect organization:', err);
      throw err;
    }
  };

  return {
    domain,
    organizationSlug,
    checkOrganization,
    isLoading,
    error
  };
}