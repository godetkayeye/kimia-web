import React from 'react';
import cn from "@core/utils/class-names";
import { PiSpinner } from "react-icons/pi";
import {DEFAULT_PRESET_COLORS} from "@/config/color-presets.ts";
import {COLOR_PRESET_KEY} from "@/config/constants.ts";
import {CgSpinnerAlt} from "react-icons/cg";

interface LoadingSpinnerProps {
    size?: number | string;
    className?: string;
    color?: string;
}

export function LoadingSpinner(
    {
        size,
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
        <CgSpinnerAlt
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
        const localStorageValue = localStorage.getItem(COLOR_PRESET_KEY);
        return JSON.parse(String(localStorageValue));
    }
}