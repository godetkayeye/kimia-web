import {BoxOperationType, CostType, CouponType, PaymentGateway} from '@/config/enums';
import { BoxType } from '@/config/enums';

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

export type TProduct = {
    id: number
    name: string
    currency: Currency
    amount: number
    article: ProductArticle
    quantity?: number
    department: Department
    isActive: boolean
}

export interface Department {
    id: number
    name: string
    level: number
    isBookable: boolean
}

export interface Currency {
    id: number;
    name?: string;
    min: string;
    symbol?: string;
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

export interface Option {
    value: string;
    label: string;
}

export type ProductArticle = {
    isActive: boolean
    shortcode: string
    thumbnails: Thumbnail[]
    collections: ArticleCollection[]
}

export type ArticleCollection = {
    id: number
    isActive: boolean
}

export type Thumbnail = {
    id: number
    name: string
    size: number
}

export interface User {
    id: number;
    name: string;
    firstname: string;
    lastname?: string;
    email: string;
    phone: string;
    avatar: string;
    locale: string;
    fullName: string;
    role: string;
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

export interface ModelOrganization {
    id: number;
    name: string;
    isSupported: boolean;
}

export interface Organization {
    id: number;
    name: string;
    slogan?: string;
    slug?: string;
    token?: string;
    email: string;
    phone: string;
    currency: Currency;
    rates: Rate[];
    thumbnail?: Thumbnail;
    thumbnailSmall?: Thumbnail;
    thumbnailBlack?: Thumbnail;
    thumbnailBlackSmall?: Thumbnail;
    address: Address;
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

export interface Currency {
    id: number;
    name?: string;
    min: string;
    symbol?: string;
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

export type TOrganization = {
    id: number
    name: string
    slogan: string
    thumbnail?: Thumbnail
    thumbnailSmall?: Thumbnail
    thumbnailBlackSmall?: Thumbnail
    currency: Currency
}

export interface Department {
    id: number
    name: string
    level: number
    isBookable: boolean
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

export interface OrderItem {
    amount: number;
    article: TProduct;
    quantity: number;
}


export interface Order {
    id: number;
    reference: string;
    name: string;
    phone: string;
    author: User; // Caissier
    waiter: User; // Serveur
    amount: number;
    currency: Currency;
    department: Department;
    rate: Rate;
    payouts: Payout[];
    status: number;
    isDeliverable: boolean;
    method: PaymentGateway;
    createdAt: string;
    updatedAt: string;
    orderItems: OrderItem[]
}

export interface Payout {
    amount: number;
    currency: Currency;
}

export interface Rate {
    id: number;
    value: number;
    currency: Currency
    reference: string
    createdAt: Date
}

export interface PaymentMethod {
    id: number;
    name: PaymentGateway
}


export interface Box {
    id: string;
    name: string;
    description?: string;
    logo?: Attachment;
    type: BoxType;
    balance: number;
    isActive: boolean;
    isDeleted: boolean;
    deletedAt?: string;
    deletedBy?: Member;
    currency: Currency;
    createdAt: string;
    createdBy?: Member;
    updatedAt?: string;
    updatedBy?: Member;
    organization: Organization;
    lastInvoiceRef?: string;
    invoiceRefSyntax?: string;
}

export interface BoxOperation {
    id: string;
    reference: string;
    description: string;
    amount: number;
    currency: Currency;
    type: BoxOperationType;
    createdAt: string;
    createdBy: Member;
    box: Box;
}

export interface Attachment {
    id: number;
    name: string;
}


export interface Member {
    id: number;
    name: string;
    email: string;
    user: User;
    phone: string;
    avatar: string;
    locale: string;
    permissions: string[];
    createdAt: string;
    updatedAt: string;
    profile: Profile;
    status: string;
}

export interface Profile{
    id: string;
    label: string;
    permissions: string[];
    isActive: boolean;
}

export interface Currency {
    id: number;
    name?: string;
    code: string;
    symbol?: string;
}

export interface Client {
    id: number;
    name: string;
    email: string;
    phone: string;
    avatar: string;
    locale: string;
    createdAt: string;
    updatedAt: string;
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


export interface Department {
    id: number
    name: string
    level: number
    isBookable: boolean
}

export type LayoverAirPortOptionType = unknown

export type TanTableProductsDataType = unknown

export interface OrderItem {
    amount: number;
    article: TProduct;
    quantity: number;
}

export interface Order {
    id: number;
    reference: string;
    name: string;
    phone: string;
    author: User; // Caissier
    waiter: User; // Serveur
    amount: number;
    currency: Currency;
    department: Department;
    rate: Rate;
    payouts: Payout[];
    status: number;
    isDeliverable: boolean;
    method: PaymentGateway;
    createdAt: string;
    updatedAt: string;
    orderItems: OrderItem[]
}

export interface Payout {
    amount: number;
    currency: Currency;
}

export interface Rate {
    id: number;
    value: number;
    currency: Currency
    reference: string
    createdAt: Date
}

export interface PaymentMethod {
    id: number;
    name: PaymentGateway
}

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

export type Combination = {
    combinationId: string;
    combinationPrice: number;
    combinationDetails: string[];
    productDetails: TProduct[];
    combinationCurrency: Currency;
    quantity?: number
}

export type CartTotal = {
    combinations: Combination[]
    remainingProducts: TProduct[]
    cartTotal: number
}
