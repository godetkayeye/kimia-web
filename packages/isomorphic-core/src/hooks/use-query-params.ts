'use client';

import {atom, useAtom} from 'jotai';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';

const queryAtom = atom('');

export function createQueryString(queryObj: any) {
    let path = [];
    for (const [key, value] of Object.entries(queryObj)) {
        path.push(`${key}=${value}`);
    }
    return path.join('&');
}

export default function useQueryParams(pathname: string = '/') {
    const [query, setQuery] = useAtom(queryAtom);
    const router = useRouter();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timeout = setTimeout(() => {
            setLoading(false);
        }, 500);
        return () => clearTimeout(timeout); // `timeout` is now correctly scoped
    }, [query]);

    const clearQueryParam = (keys: string[]) => {
        const url = new URL(location.href);
        keys.forEach((key) => url.searchParams.delete(key));
        setQuery(url.search);
        router.push(`${pathname}${url.search}`);
    };

    const setQueryParams = (data: any) => {
        let queryString = '';
        if (typeof data !== 'string') {
            queryString = createQueryString(data);
        }
        setQuery(queryString);
    };

    const getParams = (url = window.location) => {
        const params: Record<string, string | string[]> = {};
        new URL(url.toString()).searchParams.forEach((value, key) => {
            if (params[key] !== undefined) {
                if (!Array.isArray(params[key])) {
                    params[key] = [params[key]];
                }
                (params[key] as string[]).push(value);
            } else {
                params[key] = value;
            }
        });
        return params;
    };

    const updateQueryParams = (key: string, value: string | number | boolean) => {
        if (!value) {
            clearQueryParam([key]);
            return;
        }
        const url = new URL(location.href);
        url.searchParams.set(key, value.toString());
        setQuery(url.search);
        router.push(`${pathname}${url.search}`);
    };

    return {
        query,
        loading,
        getParams,
        setQueryParams,
        updateQueryParams,
        clearQueryParam,
    };
}
