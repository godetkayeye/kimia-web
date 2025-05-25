'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useGetTestQuery } from '@core/services/testQuery';

export default function TestPage() {
  const [fetchResult, setFetchResult] = useState<string>('');
  const [axiosResult, setAxiosResult] = useState<string>('');
  const [fetchError, setFetchError] = useState<string>('');
  const [axiosError, setAxiosError] = useState<string>('');
  
  const { data: rtkData, error: rtkError, isLoading: rtkLoading } = useGetTestQuery({});

  // Test avec fetch natif
  useEffect(() => {
    const testFetch = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/ping`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          credentials: 'include',
        });
        
        const data = await response.json();
        setFetchResult(JSON.stringify(data, null, 2));
      } catch (error) {
        setFetchError(String(error));
      }
    };
    
    testFetch();
  }, []);

  // Test avec Axios
  useEffect(() => {
    const testAxios = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_ENDPOINT}/ping`, {
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
          },
          withCredentials: true,
        });
        
        setAxiosResult(JSON.stringify(response.data, null, 2));
      } catch (error) {
        setAxiosError(String(error));
      }
    };
    
    testAxios();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">API Test Page</h1>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Fetch Test</h2>
        {fetchError ? (
          <div className="text-red-500">{fetchError}</div>
        ) : (
          <pre className="bg-gray-100 p-2 rounded">{fetchResult || 'Loading...'}</pre>
        )}
      </div>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Axios Test</h2>
        {axiosError ? (
          <div className="text-red-500">{axiosError}</div>
        ) : (
          <pre className="bg-gray-100 p-2 rounded">{axiosResult || 'Loading...'}</pre>
        )}
      </div>
      
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">RTK Query Test</h2>
        {rtkError ? (
          <div className="text-red-500">{JSON.stringify(rtkError, null, 2)}</div>
        ) : rtkLoading ? (
          <div>Loading...</div>
        ) : (
          <pre className="bg-gray-100 p-2 rounded">{JSON.stringify(rtkData, null, 2)}</pre>
        )}
      </div>
    </div>
  );
}