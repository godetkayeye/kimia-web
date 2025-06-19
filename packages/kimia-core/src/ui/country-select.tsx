'use client';

import React, { useMemo } from 'react';
import { Select, type SelectProps } from 'rizzui';
import countries from 'i18n-iso-countries';
import ReactCountryFlag from 'react-country-flag';

// Initialiser les locales nécessaires
countries.registerLocale(require('i18n-iso-countries/langs/en.json'));
countries.registerLocale(require('i18n-iso-countries/langs/fr.json'));

interface CountrySelectProps extends Omit<SelectProps<any>, 'options'> {
    label?: string;
    placeholder?: string;
    error?: string;
    className?: string;
    value?: string;
    onChange?: (value: string) => void;
    locale?: string;
}

export default function CountrySelect(
    {
        label,
        placeholder = 'Select country',
        error,
        className,
        value,
        onChange,
        locale = 'en',
        ...props
    }: CountrySelectProps) {
    // Générer les options de pays avec traduction selon la locale actuelle
    const countryOptions = useMemo(() => {
        const countryCodes = Object.keys(countries.getAlpha2Codes());
        return countryCodes.map((code) => ({
            value: code,
            label: countries.getName(code, locale),
            icon: (
                <ReactCountryFlag
                    countryCode={code}
                    svg
                    style={{
                        width: '1.2em',
                        height: '1.2em',
                        marginRight: '0.5em'
                    }}
                />
            )
        })).sort((a, b) => a.label.localeCompare(b.label));
    }, [locale]);

    return (
        <Select
            label={label}
            placeholder={placeholder}
            options={countryOptions}
            value={value}
            onChange={onChange}
            error={error}
            className={className}
            getOptionValue={(option) => option.value}
            searchable
            displayValue={(selected) => {
                const selectedOption = countryOptions.find((option) => option.value === selected);
                return selectedOption?.label && <>
                    <ReactCountryFlag
                        countryCode={selectedOption.value}
                        svg
                        style={{
                            width: '1.2em',
                            height: '1.2em',
                        }}
                    />
                    <span className="ml-2">{selectedOption.label}</span>
                </> || '';
            }}
            prefix={(selected) => {
                const selectedOption = countryOptions.find((option) => option.value === selected);
                return selectedOption ? (
                    <ReactCountryFlag
                        countryCode={selectedOption.value}
                        svg
                        style={{
                            width: '1.2em',
                            height: '1.2em',
                        }}
                    />
                ) : null;
            }}
            getOptionDisplayValue={(option) => (
                <div className="flex items-center">
                    {option.icon}
                    <span className="ml-2">{option.label}</span>
                </div>
            )}
            {...props}
        />
    );
}