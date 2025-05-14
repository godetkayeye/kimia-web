import {CostType, CouponType} from '@/config/enums';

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

export type ProductColor = {
    name?: string;
    code?: string;
};

export interface CartItem {
    id: number;
    name: string;
    slug?: string;
    description?: string;
    image: string;
    color?: ProductColor | null;
    price: number;
    salePrice?: number;
    quantity: number;
    size: number;
    stock?: number;
    discount?: number;
}

export type Product = {
    id: number;
    slug?: string;
    title: string;
    description?: string;
    price: number;
    sale_price?: number;
    thumbnail: string;
    colors?: ProductColor[];
    sizes?: number[];
};

export type PosProduct = {
    id: number;
    name: string;
    description: string;
    image: string;
    price: number;
    salePrice: number;
    quantity: number;
    size: number;
    discount?: number;
};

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

export interface User {
    id?: string;
    fullName: string;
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

export interface Column {
    id: string;
    title: string;
}

export interface TaskColumn {
    id: string;
    title: string;
    tasks?: Task[];
}

export interface Project {
    id: number;
    name: string;
    description?: string;
    actualBudget?: number;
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

export interface TeamMember {
    id: number;
    team: string;
    user: {
        email: string;
        fullName: string;
    };
    status: string;
    permissions: string[];
    joinedAt?: string | null;
    createdAt: string;
    lastConnectedAt?: string | null;
    performance?: number;
    role: {
        id: number;
        name: string;
    };
}

export const TaskPriorityColors = {
    L: 'info',
    M: 'primary',
    H: 'warning',
    U: 'danger',
};

export const TaskPriorities = {
    L: 'Basse priorité',
    M: 'Priorité moyenne',
    H: 'Haute priorité',
    U: 'Urgente',
}

export const TaskComplexities = {
    S: 'Simple',
    M: 'Moyenne',
    C: 'Complexe',
    A: 'Avancée',
}

export const TaskStatusOptions = [
    {label: 'Créée', value: 'C'},
    {label: 'En cours', value: 'P'},
    {label: 'Terminée', value: 'D'},
    {label: 'En attente', value: 'H'},
    {label: 'Annulée', value: 'X'},
];

export interface CalendarPlanning {
    id?: string;
    title: string;
    description?: string;
    type: string;
    category: string;
    startDate: Date;
    endDate: Date;
    allDay?: boolean;
    users?: any;
}