import {cookies} from "next/headers";
import {organizationCookiesKey, tokenCookiesKey} from "@/config/constants.ts";


export async function getMember(id: string) {
    const cookieStore = cookies();
    const token = cookieStore.get(tokenCookiesKey);
    const organization = cookieStore.get(organizationCookiesKey);
    const orgData = organization ? JSON.parse(organization.value) : null;

    const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/members/${id}`, {
        headers: {
            'Authorization': `Bearer ${token?.value}`,
            'X-Application-Token': orgData?.token || '',
            'Accept': 'application/json',
        },
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error('Failed to fetch member');
    }

    return response.json();
}