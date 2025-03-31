'use client';

import { Input, InputProps } from 'rizzui';
import { PiMagnifyingGlassBold } from 'react-icons/pi';
import cn from '@core/utils/class-names';

interface SearchInputProps extends Omit<InputProps, 'prefix'> {
    isSearching?: boolean;
    onSearch?: (value: string) => void;
}

export default function SearchInput({ 
    isSearching,
    onSearch,
    value,
    onChange,
    className,
    ...props 
}: SearchInputProps) {
    return (
        <Input
            type="search"
            value={value}
            onChange={(e) => {
                onChange?.(e);
                onSearch?.(e.target.value);
            }}
            prefix={
                <PiMagnifyingGlassBold 
                    className={cn(
                        "h-4 w-4",
                        isSearching && "animate-spin"
                    )} 
                />
            }
            clearable
            onClear={() => {
                onSearch?.('');
                onChange?.('' as any);
            }}
            className={className}
            {...props}
        />
    );
}