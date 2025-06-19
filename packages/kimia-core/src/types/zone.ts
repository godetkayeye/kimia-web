import { Address } from './address';

export enum ZoneTypeEnum {
    PHYSICAL = 'physical',
    ADMINISTRATIVE = 'admin',
    DELIVERY = 'delivery',
    BILLING = 'billing',
    STORAGE = 'storage',
    PRODUCTION = 'production',
    SERVICE = 'service',
    VIRTUAL = 'virtual'
}

export enum ShippingZoneTypeEnum {
    URBAN = 'urban',
    SUBURBAN = 'suburban',
    RURAL = 'rural',
    REMOTE = 'remote',
    INTERNATIONAL = 'international',
    EXPRESS = 'express',
    STANDARD = 'standard',
    ECONOMIC = 'economic'
}

export interface Zone {
    id: string;
    name: string;
    description?: string;
    requiresAttendanceTracking: boolean;
    type: ZoneTypeEnum;
    address?: Address;
    deliveryZoneType?: ShippingZoneTypeEnum;
    deliveryFeeMultiplier?: number;
    keywords?: string[];
    parentZone?: Zone;
    childZones?: Zone[];
    geoCoordinates?: [number, number]; // [latitude, longitude]
    boundaries?: any[]; // GeoJSON polygon coordinates
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CreateZoneDto {
    name: string;
    description?: string;
    requiresAttendanceTracking?: boolean;
    type?: ZoneTypeEnum;
    address?: string; // ID of the address
    deliveryZoneType?: ShippingZoneTypeEnum;
    deliveryFeeMultiplier?: number;
    keywords?: string[];
    parentZone?: string; // ID of the parent zone
    geoCoordinates?: [number, number];
    boundaries?: any[];
    isActive?: boolean;
}

export interface UpdateZoneDto {
    name?: string;
    description?: string;
    requiresAttendanceTracking?: boolean;
    type?: ZoneTypeEnum;
    address?: string; // ID of the address
    deliveryZoneType?: ShippingZoneTypeEnum;
    deliveryFeeMultiplier?: number;
    keywords?: string[];
    parentZone?: string; // ID of the parent zone
    geoCoordinates?: [number, number];
    boundaries?: any[];
    isActive?: boolean;
}
