import React from 'react';
import cn from "@core/utils/class-names";
import { PiSpinner } from "react-icons/pi";
import {PRESET_STORAGE_KEY} from "@config/constants";
import {DEFAULT_PRESET_COLORS} from "@config/color-presets";

interface LoadingSpinnerProps {
    size?: number | string;
    className?: string;
    color?: string;
}

export function LoadingSpinner(
    {
        size = 80,
        className,
        color
    }: LoadingSpinnerProps) {
    // @ts-ignore
    const colorPrimary = color || getLocalStoragePreset()?.default || DEFAULT_PRESET_COLORS.default;
    
    const sizeStyle = typeof size === 'number' ? `${size}px` : size;
    
    return (
        <div className={cn('flex items-center justify-center', className)}>
            <PiSpinner 
                className="animate-spin" 
                style={{ 
                    color: colorPrimary,
                    width: sizeStyle,
                    height: sizeStyle
                }}
                aria-label="Loading"
                role="progressbar"
            />
        </div>
    );
}

export function DefaultLoadingSpinner(props: LoadingSpinnerProps) {
    // @ts-ignore
    const color = props?.color || getLocalStoragePreset()?.default || DEFAULT_PRESET_COLORS.default;

    return (
        <PiSpinner
            className={cn(props.className, "animate-spin")}
            style={{
                color: color,
                width: props.size,
                height: props.size,
            }}
            aria-label="Loading"
            role="progressbar"
        />
    );
}

function getLocalStoragePreset() {
    if (typeof window !== 'undefined') {
        const localStorageValue = localStorage.getItem(PRESET_STORAGE_KEY);
        return JSON.parse(String(localStorageValue));
    }
}