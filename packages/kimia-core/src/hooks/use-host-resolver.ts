"use client";

import { useCallback, useEffect, useState } from 'react';

export default function useHostResolver() {
  const [organizationSlug, setOrganizationSlug] = useState<string | null>(null);

  useEffect(() => {
    // Extraire le slug de l'organisation depuis le hostname
    const hostname = window.location.hostname;
    const parts = hostname.split('.');
    if (parts.length > 2) {
      setOrganizationSlug(parts[0]);
    }
  }, []);

  const checkOrganization = useCallback(async () => {
    if (!organizationSlug) return;
    
    try {
      // Ici, vous pouvez ajouter la logique pour vérifier l'organisation
      // Par exemple, faire un appel API pour valider le slug
      console.log('Checking organization:', organizationSlug);
    } catch (error) {
      console.error('Error checking organization:', error);
    }
  }, [organizationSlug]);

  return {
    organizationSlug,
    checkOrganization,
  };
}