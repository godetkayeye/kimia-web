

export enum AddressTypeEnum {
    BILLING = 'billing',
    SHIPPING = 'shipping',
    HOME = 'home',
    WORK = 'work',
    OTHER = 'other'
}

export interface Address {
    id: number;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    district?: string;
    commune?: string;
    contactName?: string;
    contactPhone?: string;
    isDefault: boolean;
    type: AddressTypeEnum;
    latitude?: number;
    longitude?: number;
    number: string;
    formattedAddress?: string;
    client?: any;
    member?: any;
    organization?: any;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateAddressDto {
    street: string;
    city: string;
    postalCode: string;
    country: string;
    district?: string;
    commune?: string;
    contactName?: string;
    contactPhone?: string;
    isDefault?: boolean;
    type?: AddressTypeEnum;
    latitude?: number;
    longitude?: number;
    number: string;
    client?: string;
    member?: string;
    organization?: string;
}

export interface UpdateAddressDto {
    street?: string;
    city?: string;
    postalCode?: string;
    country?: string;
    district?: string;
    commune?: string;
    contactName?: string;
    contactPhone?: string;
    isDefault?: boolean;
    type?: AddressTypeEnum;
    latitude?: number;
    longitude?: number;
    number?: string;
    client?: string;
    member?: string;
    organization?: string;
}

export interface GoogleMapLocation {
    lat?: number;
    lng?: number;
    street_number?: string;
    route?: string;
    street_address?: string;
    city?: string;
    state?: string;
    country?: string;
    zip?: string;
    formattedAddress?: string;
}