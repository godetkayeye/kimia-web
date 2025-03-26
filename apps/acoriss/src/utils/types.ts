import { CouponType, PaymentGateway } from "./enums";

export interface User {
  id: number;
  name: string;
  firstname: string;
  lastname?: string;
  email: string;
  phone: string;
  avatar: string;
  locale: string;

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

export interface ProductColor {
  name?: string;
  code?: string;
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

export interface Product {
  id: number;
  slug?: string;
  title: string;
  description?: string;
  price: number;
  currency?: Currency;
  sale_price?: number;
  thumbnail: string;
  colors?: ProductColor[];
  sizes?: number[];
  quantity?: number
}

export interface Currency {
  id: number;
  name?: string;
  min: string;
  symbol?: string;
}

export interface PosProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  currency?: Currency;
  salePrice: number;
  quantity: number;
  size: number;
  discount?: number;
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

export type Thumbnail = {
  id: number
  name: string
  size: number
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
