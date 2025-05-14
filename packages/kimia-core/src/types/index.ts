import {
    CostType,
    CouponType, 
} from '@/config/enums';
import {Currency} from './currency';

export interface Coupon {
    id: string;
    name: string;
    type: CouponType;
    slug: string;
    amount?: string;
    code?: string;
}

export interface Address {
    customerName?: string;
    phoneNumber?: string;
    country?: string;
    state?: string;
    city?: string;
    zip?: string;
    street?: string;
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

export interface CalendarEvent {
    id?: string;
    start: Date;
    end: Date;
    allDay?: boolean;
    title: string;
    description?: string;
    location?: string;
}

export interface FlightingCardProps {
    id: number;
    image: string;
    title: string;
    price: string;
    meta?: {
        model: string;
        hours: string;
        stop: string;
    };
    class: string;
    bucket: {
        luggage?: string;
        bag?: string;
    };
    airlines?: string;
    routes?: {
        arrivalDate: Date | string;
        arrivalTime: Date | string;
        departureDate: Date | string;
        departureTime: Date | string;
        departureCityCode: string;
        departureCity: string;
        departureTerminal: string;
        arrivalCityCode: string;
        arrivalCity: string;
        arrivalTerminal: string;
        layover: {
            layoverCityCode: string;
            layoverCity: string;
            layoverTerminal: string;
            layoverTime: string;
        }[];
    };
    cheapest?: boolean;
    best?: boolean;
    quickest?: boolean;
}

type Priority = 'L' | 'M' | 'H' | 'U';
type Complexity = 'C' | 'B' | 'A';
type TaskStatus = 'C' | 'P' | 'D' | 'H' | 'X';

export interface TaskCost {
    type: string;
    isBudgeted: boolean;
    budgetedCost?: string;
    isEngaged: boolean;
    actualCost?: string;
    comments?: string;
}

export interface Assignment {
    user: User; // URL
    role: 'project_manager' | 'developer' | 'designer' | 'tester' | 'stakeholder';
}

export interface Task {
    id?: number;
    name: string;
    description: string;
    startDate: string; // ISO date string
    dueDate: string; // ISO date string
    priority: Priority;
    duration: string;
    plannedDuration: string;
    status: TaskStatus;
    complexity: Complexity;
    cost: TaskCost;
    assignments: Assignment[];
    progression?: number;
}

export interface Project {
    id: number;
    name: string;
    description?: string;
    token?: string;
}

export interface Cost {
    id: number;
    type: CostType;
    description: string;
    createdAt: string;
    project: {
        id: number;
        name: string;
    };
    task?: {
        id: number;
        name: string;
    };
    actualCost: number;
    budgetedCost?: number;
    comments?: string;
}

export interface Task {
    id?: number;
    reference: string;
    description: string;
    startDate: string; // ISO date string
    dueDate: string; // ISO date string
    priority: Priority;
    duration: string;
    plannedDuration: string;
    status: TaskStatus;
    complexity: Complexity;
    cost: TaskCost;
    assignments: Assignment[];
    progression?: number;
}

// Interface for Material
export interface Material {
    id: number;
    name: string;
    cost: Cost;
    quantity: number;
    unit?: string;
    usagePercentage?: number;
    createdAt: string;
    status: string;
}

// Interface for MaterialSupply
export interface MaterialSupply {
    id: number;
    material: Material;
    quantity: number;
    cost: number;
}

// Interface for Supply
export interface Supply {
    id: number;
    transport?: Transport;
    project: Project;
    materialSupplies: MaterialSupply[];
}

// Interface for Transport
export interface Transport {
    id: number;
    vehicleType: string;
    status: string;
    departureTime: Date;
    arrivalTime: Date;
    cost: number;
    driverName: string;
    driverPhone?: string;
    transportCompany?: string;
    originLocation?: string;
    destinationLocation?: string;
    project: Project;
    supplies: Supply[];
}

export interface Option {
    value: string;
    label: string;
}

export type Atachment = {
    id: number
    name: string
    size: number
}

export interface User {
    id: number;
    name: string;
    firstname: string;
    lastname?: string;
    surname?: string;
    email: string;
    phone: string;
    image?: string;
    locale: string;
    fullName: string;
    roles: string;
    permissions: string[];
    createdAt: string;
    lastConnectedAt: string;
    isActive: boolean;
}

export interface Coupon {
    id: string;
    name: string;
    type: CouponType;
    slug: string;
    amount?: string;
    code?: string;
}

export interface Address {
    id: number;
    customerName?: string;
    phoneNumber?: string;
    country?: string;
    state?: string;
    city?: string;
    zip?: string;
    street?: string;
}


export interface CalendarEvent {
    id?: string;
    start: Date;
    end: Date;
    allDay?: boolean;
    title: string;
    description?: string;
    location?: string;
}

export interface FlightingCardProps {
    id: number;
    image: string;
    title: string;
    price: string;
    meta?: {
        model: string;
        hours: string;
        stop: string;
    };
    class: string;
    bucket: {
        luggage?: string;
        bag?: string;
    };
    airlines?: string;
    routes?: {
        arrivalDate: Date | string;
        arrivalTime: Date | string;
        departureDate: Date | string;
        departureTime: Date | string;
        departureCityCode: string;
        departureCity: string;
        departureTerminal: string;
        arrivalCityCode: string;
        arrivalCity: string;
        arrivalTerminal: string;
        layover: {
            layoverCityCode: string;
            layoverCity: string;
            layoverTerminal: string;
            layoverTime: string;
        }[];
    };
    cheapest?: boolean;
    best?: boolean;
    quickest?: boolean;
}

type CollectionConditon = {
    id: number
}

export type Category = {
    id: number
    name: string
    icon: string
    onMenu: boolean
    conditionAmount?: number
    withConditions: boolean
    conditionCurrency?: Currency
    conditionCollections?: CollectionConditon[][]
}


export interface Attachment {
    id: number;
    name: string;
    size: number;
    mimeType: string;
    dimensions?: [];
    contentUrl?: string;
    isActive: boolean;
}

export interface CalendarEvent {
    id?: string;
    start: Date;
    end: Date;
    allDay?: boolean;
    title: string;
    description?: string;
    location?: string;
}

export interface FlightingCardProps {
    id: number;
    image: string;
    title: string;
    price: string;
    meta?: {
        model: string;
        hours: string;
        stop: string;
    };
    class: string;
    bucket: {
        luggage?: string;
        bag?: string;
    };
    airlines?: string;
    routes?: {
        arrivalDate: Date | string;
        arrivalTime: Date | string;
        departureDate: Date | string;
        departureTime: Date | string;
        departureCityCode: string;
        departureCity: string;
        departureTerminal: string;
        arrivalCityCode: string;
        arrivalCity: string;
        arrivalTerminal: string;
        layover: {
            layoverCityCode: string;
            layoverCity: string;
            layoverTerminal: string;
            layoverTime: string;
        }[];
    };
    cheapest?: boolean;
    best?: boolean;
    quickest?: boolean;
}

export type LayoverAirPortOptionType = unknown

export type TanTableProductsDataType = unknown


export type CardClient = {
    email: string
    firstname: string
    id: number
    isActive: boolean
    lastname: string
    phone: string
}

export type CardWallet = {
    balance: number
    currency: string
    isActive: boolean
}

export type PaymentCard = {
    cardNumber: string
    client: CardClient
    expiryAt: string
    id: number
    isActive: boolean
    wallets: CardWallet[]
    passwordRequired?: boolean
}