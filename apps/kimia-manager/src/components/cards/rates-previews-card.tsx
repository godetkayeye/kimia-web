"use client"

import { useGetRatesQuery } from "@core/services/rateQuery"
import { Rate } from "@core/types/rate"
import cn from "@core/utils/class-names"
import { useEffect, useMemo, useState } from "react"
import { PiBank } from "react-icons/pi"
import {CURRENCY_CODE} from "@core/types/currency";
import {toCurrency} from "@core/utils/to-currency";
import useOrganization from "@/hooks/use-organization";

export default function RatesPreviewCard() {
  const [currentIndex, setCurrentIndex] = useState<number>()
  const { isLoading } = useGetRatesQuery({})
  const { organization } = useOrganization()
  const rates: Rate[] = organization?.rates || []

  const allRates = useMemo(() => rates.filter(r => r.currency.code != CURRENCY_CODE), [rates])

  useEffect(() => {
    if (allRates.length) {
      setCurrentIndex(0)
    }
  }, [allRates])

  const currentRate = useMemo(() => (allRates.length && currentIndex != undefined) ? allRates[currentIndex] : undefined, [allRates, currentIndex])

  if (isLoading) {
    return (
      <div className="w-[300px] h-[80px] bg-gray-200 animate-pulse rounded-xl"></div>
    )
  }

  return (
    <div
      className={cn(
        'w-full rounded-[10px] h-[80px] min-w-[300px] border border-gray-300 px-5 py-2 @container',
      )}
    >
      <div className="flex items-center gap-5">
        <span
          style={{ backgroundColor: "#8A63D2" }}
          className={cn(
            'flex rounded-[14px] p-2.5 text-gray-0 dark:text-gray-900'
          )}
        >
          <PiBank className="h-auto w-[30px]" />
        </span>
        <div className="space-y-2">
          <p className="text-gray-500 ">
            Taux du jour
          </p>
          <div className="w-full flex flex-col"></div>
          {
            currentRate && (
              <p
                className="font-lexend text-lg font-semibold text-gray-900 2xl:text-[20px] 3xl:text-[22px] dark:text-gray-700">
                {toCurrency(currentRate.value, currentRate.currency.code)}
              </p>
            )
          }
        </div>
      </div>
    </div>
  )
}
