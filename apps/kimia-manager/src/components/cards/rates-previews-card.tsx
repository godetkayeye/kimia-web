'use client'

import { useGetRatesQuery } from '@core/services/rateQuery'
import { Rate } from '@core/types/rate'
import ExchangeIcon from '@core/components/icons/money-in-hand'
import { useMemo } from 'react'
import { toCurrency } from '@core/utils/to-currency'
import useOrganization from '@/hooks/use-organization'

export default function RatesPreviewCard() {
    const { isLoading } = useGetRatesQuery({})
    const { organization, currentCurrency } = useOrganization()
    const rates: Rate[] = organization?.rates || []

    // Filtrer les taux pour obtenir uniquement ceux de la devise courante
    const currentRate = useMemo(() => {
        if (!currentCurrency || !rates.length) return undefined

        // Trouver le taux le plus récent pour la devise courante
        return rates
            .filter(r => r.currency.code === currentCurrency.code)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0]
    }, [rates, currentCurrency])

    if (isLoading) {
        return <div className="w-[250px] h-[80px] bg-gray-200 animate-pulse rounded-xl border border-gray-300"></div>
    }

    return (
        <div className={'w-[250px] flex items-center gap-2 px-2 py-1.5 rounded-xl border border-gray-300'}>
            <span
                style={{ backgroundColor: '#ae90e6' }}
                className={'flex rounded-lg p-2.5 text-gray-0 dark:text-gray-900'}
            >
              <ExchangeIcon className="h-auto w-[30px]" />
            </span>
            <div className="space-y-2">
                <h3 className="text-xs font-medium text-gray-500">
                    Taux du jour
                </h3>
                {currentRate ? (
                    <p className="font-lexend text-lg font-semibold text-gray-900 2xl:text-[18px] 3xl:text-[20px] dark:text-gray-700">
                        {toCurrency(currentRate.value, currentRate.currency.code)}
                    </p>
                ) : (
                    <p className="font-lexend text-sm font-semibold text-gray-900 dark:text-gray-700">
                        Aucun taux disponible
                    </p>
                )}
            </div>
        </div>
    )
}
