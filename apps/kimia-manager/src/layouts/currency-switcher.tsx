"use client";

import { useGetCurrenciesQuery } from "@core/services/currencyQuery";
import { useDispatch, useSelector } from "react-redux";
import { Currency } from "@core/types/currency";
import { Select } from "rizzui";
import cn from "@core/utils/class-names";
import React, { useEffect, useMemo } from "react";
import { selectCurrency } from "@/store/selections";
import { AppDispatch, RootState } from "@/store";
import useOrganization from '@/hooks/use-organization'
import { currentCurrencyKey } from '@core/config/constants'

export default function CurrencySwitcher({
  className,
  iconClassName,
  selectClassName,
}: {
  className?: string;
  iconClassName?: string;
  selectClassName?: string;
}) {
  const { data: currencies = [], isLoading } = useGetCurrenciesQuery();
  const currentCurrency = useSelector((state: RootState) => state.selections.currentCurrency);
  const dispatch: AppDispatch = useDispatch();
  const { organization, isOrganizationAuthenticated } = useOrganization();

  // Transformer les devises en options pour le sélecteur
  const transformedOptions = useMemo(() => 
    currencies.map((currency: Currency) => ({
      value: currency.id,
      label: currency.code,
    })),
    [currencies]
  );

  // Déterminer l'option sélectionnée basée sur la devise actuelle
  const selectedOption = useMemo(() => ({
    value: currentCurrency?.id || "",
    label: currentCurrency?.code || "",
  }), [currentCurrency]);

  // Effet pour définir la devise de l'organisation comme devise courante
  useEffect(() => {
    if (isOrganizationAuthenticated && organization?.currency && (!currentCurrency || currentCurrency.id !== organization.currency.id)) {
      dispatch(selectCurrency(organization.currency));

      if (typeof window !== 'undefined') {
        localStorage.setItem(currentCurrencyKey, JSON.stringify(organization.currency));
      }
    }
  }, [isOrganizationAuthenticated, organization, currentCurrency, dispatch]);

  // Charger la devise depuis localStorage au démarrage si aucune organisation n'est connectée
  useEffect(() => {
    if (typeof window !== 'undefined' && !currentCurrency && !isLoading && !isOrganizationAuthenticated) {
      try {
        const savedCurrency = localStorage.getItem(currentCurrencyKey);
        if (savedCurrency) {
          const parsedCurrency = JSON.parse(savedCurrency) as Currency;
          dispatch(selectCurrency(parsedCurrency));
        } else if (currencies.length > 0) {
          // Si pas de devise sauvegardée, utiliser la première disponible
          dispatch(selectCurrency(currencies[0]));
          localStorage.setItem(currentCurrencyKey, JSON.stringify(currencies[0]));
        }
      } catch (error) {
        console.error('Error loading currency from localStorage:', error);
      }
    }
  }, [isLoading, currencies, currentCurrency, dispatch, isOrganizationAuthenticated]);

  // Gérer le changement de devise
  const handleChange = (selected: any) => {
    const selectedCurrency = currencies.find((c: Currency) => c.id === selected.value);
    if (selectedCurrency) {
      // Mettre à jour le state Redux
      dispatch(selectCurrency(selectedCurrency));
      
      // Sauvegarder dans localStorage pour persistance
      if (typeof window !== 'undefined') {
        localStorage.setItem(currentCurrencyKey, JSON.stringify(selectedCurrency));
      }
    }
  };

  if (isLoading) {
    return (
      <div className="h-[34px] md:h-9 w-20 bg-slate-300 animate-pulse rounded-md"></div>
    );
  }

  return (
    <Select
      size="sm"
      className={cn("w-auto", className)}
      placement="bottom-end"
      options={transformedOptions}
      value={selectedOption}
      onChange={handleChange}
      dropdownClassName="w-auto"
      suffixClassName={iconClassName}
      selectClassName={cn(
        "w-auto h-[34px] md:h-9 ring-0 border-none shadow backdrop-blur-md dark:bg-gray-100",
        selectClassName
      )}
    />
  );
}