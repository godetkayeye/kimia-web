import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { ArticleDepartment } from '@core/types/article-department'
import { Currency } from '@core/types/currency'
import { LOCALE_DEFAULT } from '@/config/constants'
import {
  addItemWithQuantity,
  updateCartState,
  removeItemOrQuantityUtils,
  removeItemUtils,
  CartData
} from './cart.utils'

// Devise par défaut
const initialCurrency: Currency = {
  id: 'USD',
  code: 'USD',
  symbol: '$',
  name: 'Dollar',
  isActive: true,
}

export interface CartState {
  carts: Record<string, CartData>;
  departments: Record<string, CartData>;
  activeCartId: string;
  activeDepartmentId?: string;
  currency: Currency;
  language: string;
}

// Panier par défaut
const defaultCartData: CartData = {
  items: [],
  combinations: [],
  isEmpty: true,
  totalItems: 0,
  totalUniqueItems: 0,
  total: 0,
  subTotal: 0,
  tax: 0,
  meta: {}
}

export const initialState: CartState = {
  carts: { 'default': { ...defaultCartData } },
  departments: {},
  activeCartId: 'default',
  currency: initialCurrency,
  language: LOCALE_DEFAULT
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Créer un nouveau panier
    createCart: (state, action: PayloadAction<{ cartId: string }>) => {
      if (!state.carts[action.payload.cartId]) {
        state.carts[action.payload.cartId] = { ...defaultCartData }
      }
    },

    // Créer un nouveau département
    createDepartment: (state, action: PayloadAction<{ departmentId: string }>) => {
      if (!state.departments[action.payload.departmentId]) {
        state.departments[action.payload.departmentId] = { ...defaultCartData }
      }
    },

    // Définir le panier actif
    setActiveCart: (state, action: PayloadAction<{ cartId: string | null }>) => {
      // Si cartId est null, revenir au panier par défaut
      if (action.payload.cartId === null) {
        state.activeCartId = 'default'
        state.activeDepartmentId = undefined // Désactiver le département actif

        // S'assurer que le panier par défaut existe
        if (!state.carts['default']) {
          state.carts['default'] = { ...defaultCartData }
        }

        return
      }

      // Créer le panier s'il n'existe pas
      if (!state.carts[action.payload.cartId]) {
        state.carts[action.payload.cartId] = { ...defaultCartData }
      }

      // Définir le panier actif et désactiver le département actif
      state.activeCartId = action.payload.cartId
      state.activeDepartmentId = undefined
    },

    // Définir le département actif
    setActiveDepartment: (state, action: PayloadAction<{ departmentId: string | null }>) => {
      // Si departmentId est null, désactiver le département actif
      if (action.payload.departmentId === null) {
        state.activeDepartmentId = undefined
        return
      }

      // Créer le département s'il n'existe pas
      if (!state.departments[action.payload.departmentId]) {
        state.departments[action.payload.departmentId] = { ...defaultCartData }
      }

      // Définir le département actif (prioritaire sur le panier)
      state.activeDepartmentId = action.payload.departmentId
    },

    // Supprimer un panier
    removeCart: (state, action: PayloadAction<{ cartId: string }>) => {
      if (state.carts[action.payload.cartId]) {
        delete state.carts[action.payload.cartId]

        // Si on supprime le panier actif, on revient au panier par défaut
        if (state.activeCartId === action.payload.cartId) {
          state.activeCartId = 'default'
          // Créer le panier par défaut s'il n'existe pas
          if (!state.carts['default']) {
            state.carts['default'] = { ...defaultCartData }
          }
        }
      }
    },

    // Supprimer un département
    removeDepartment: (state, action: PayloadAction<{ departmentId: string }>) => {
      if (state.departments[action.payload.departmentId]) {
        delete state.departments[action.payload.departmentId]

        // Si on supprime le département actif, on désactive
        if (state.activeDepartmentId === action.payload.departmentId) {
          state.activeDepartmentId = undefined
        }
      }
    },

    // Ajouter des articles au panier
    addItemsToCart: (state, action: PayloadAction<{ items: ArticleDepartment[], cartId?: string }>) => {
      const cartId = action.payload.cartId || state.activeCartId

      if (!state.carts[cartId]) {
        state.carts[cartId] = { ...defaultCartData }
      }

      const cart = state.carts[cartId]

      // Ajouter l'ID du panier à chaque article pour le suivi
      const itemsWithCartId = action.payload.items.map(item => ({
        ...item,
        cartId
      }))

      const items = [...cart.items, ...itemsWithCartId]
      updateCartState(cart, items, cart.combinations)
    },

    // Ajouter des articles au département
    addItemsToDepartment: (state, action: PayloadAction<{ items: ArticleDepartment[], departmentId?: string }>) => {
      const departmentId = action.payload.departmentId || state.activeDepartmentId

      // Si aucun département n'est actif ou spécifié, ne rien faire
      if (!departmentId) return

      if (!state.departments[departmentId]) {
        state.departments[departmentId] = { ...defaultCartData }
      }

      const department = state.departments[departmentId]

      // Ajouter l'ID du département à chaque article pour le suivi
      const itemsWithDepartmentId = action.payload.items.map(item => ({
        ...item,
        departmentId
      }))

      const items = [...department.items, ...itemsWithDepartmentId]
      updateCartState(department, items, department.combinations)
    },

    // Ajouter un article au panier
    addItemToCart: (state, action: PayloadAction<{
      item: ArticleDepartment;
      quantity: number;
      cartId?: string
    }>) => {
      const cartId = action.payload.cartId || state.activeCartId

      if (!state.carts[cartId]) {
        state.carts[cartId] = { ...defaultCartData }
      }

      const cart = state.carts[cartId]

      // Ajouter l'ID du panier à l'article pour le suivi
      const itemWithCartId = {
        ...action.payload.item,
        cartId
      }

      const items = addItemWithQuantity(
        cart.items,
        itemWithCartId,
        action.payload.quantity
      )

      updateCartState(cart, items, cart.combinations)
    },

    // Ajouter un article au département
    addItemToDepartment: (state, action: PayloadAction<{
      item: ArticleDepartment;
      quantity: number;
      departmentId?: string
    }>) => {
      const departmentId = action.payload.departmentId || state.activeDepartmentId

      // Si aucun département n'est actif ou spécifié, ne rien faire
      if (!departmentId) return

      if (!state.departments[departmentId]) {
        state.departments[departmentId] = { ...defaultCartData }
      }

      const department = state.departments[departmentId]

      // Ajouter l'ID du département à l'article pour le suivi
      const itemWithDepartmentId = {
        ...action.payload.item,
        departmentId
      }

      const items = addItemWithQuantity(
        department.items,
        itemWithDepartmentId,
        action.payload.quantity
      )

      updateCartState(department, items, department.combinations)
    },

    // Supprimer un article ou réduire sa quantité
    removeItemOrQuantity: (state, action: PayloadAction<{
      id: string | number;
      quantity?: number;
      cartId?: string;
      departmentId?: string
    }>) => {
      const { id, quantity, cartId, departmentId } = action.payload

      // Déterminer si on cible un département ou un panier
      if (departmentId) {
        // Cibler un département
        if (!state.departments[departmentId]) return

        const department = state.departments[departmentId]
        const items = removeItemOrQuantityUtils(department.items, id, quantity || 1)
        updateCartState(department, items, department.combinations)
      } else {
        // Cibler un panier
        const targetCartId = cartId || state.activeCartId
        if (!state.carts[targetCartId]) return

        const cart = state.carts[targetCartId]
        const items = removeItemOrQuantityUtils(cart.items, id, quantity || 1)
        updateCartState(cart, items, cart.combinations)
      }
    },

    // Supprimer complètement un article
    removeItem: (state, action: PayloadAction<{
      id: string | number;
      cartId?: string;
      departmentId?: string
    }>) => {
      const { id, cartId, departmentId } = action.payload

      // Déterminer si on cible un département ou un panier
      if (departmentId) {
        // Cibler un département
        if (!state.departments[departmentId]) return

        const department = state.departments[departmentId]
        const items = removeItemUtils(department.items, id)
        updateCartState(department, items, department.combinations)
      } else {
        // Cibler un panier
        const targetCartId = cartId || state.activeCartId
        if (!state.carts[targetCartId]) return

        const cart = state.carts[targetCartId]
        const items = removeItemUtils(cart.items, id)
        updateCartState(cart, items, cart.combinations)
      }
    },

    // Mettre à jour la langue du panier
    updateCartLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload
    },

    // Réinitialiser un panier ou un département
    resetCart: (state, action: PayloadAction<{ cartId?: string; departmentId?: string }>) => {
      const { cartId, departmentId } = action.payload

      // Déterminer si on cible un département ou un panier
      if (departmentId) {
        // Cibler un département
        if (!state.departments[departmentId]) return

        state.departments[departmentId] = { ...defaultCartData }
      } else if (cartId) {
        // Cibler un panier
        if (!state.carts[cartId]) return

        state.carts[cartId] = { ...defaultCartData }
      } else if (state.activeDepartmentId) {
        // Réinitialiser le département actif si aucun ID n'est spécifié
        state.departments[state.activeDepartmentId] = { ...defaultCartData }
      } else if (state.activeCartId) {
        // Réinitialiser le panier actif si aucun ID n'est spécifié
        state.carts[state.activeCartId] = { ...defaultCartData }
      }
    },

    // Réinitialiser tous les paniers et départements
    resetAllCarts: (state) => {
      state.carts = { 'default': { ...defaultCartData } }
      state.departments = {}
      state.activeCartId = 'default'
      state.activeDepartmentId = undefined
    },

    // Ajouter un article par scan de code-barres
    addItemByScan: (state, action: PayloadAction<{
      barcode: string;
      articles: ArticleDepartment[];
      cartId?: string;
      departmentId?: string;
    }>) => {
      const { barcode, articles, cartId, departmentId } = action.payload;

      // Fonction de normalisation
      const normalize = (value: any) => {
        if (value === null || value === undefined) return '';
        return String(value).trim().replace(/\s+/g, '');
      };
      
      // Rechercher l'article correspondant au code-barres
      const article = articles.find(a => normalize(barcode) === normalize(a?.barcode));

      if (!article) {
        console.warn('Article not found with barcode:', barcode);
        return;
      }
      
      // Ajouter un ID unique à l'article pour éviter les problèmes de clés React
      const articleWithUniqueId = {
        ...article,
        uniqueId: `${article.id}_${Date.now()}`
      };
      
      // Déterminer si on cible un département ou un panier
      if (departmentId) {
        // Cibler un département
        if (!state.departments[departmentId]) {
          state.departments[departmentId] = { ...defaultCartData };
        }
        
        const department = state.departments[departmentId];
        
        // Ajouter l'ID du département à l'article pour le suivi
        const itemWithDepartmentId = {
          ...articleWithUniqueId,
          departmentId
        };
        
        const items = addItemWithQuantity(
          department.items,
          itemWithDepartmentId,
          1
        );
        
        updateCartState(department, items, department.combinations);
      } else {
        // Cibler un panier
        const targetCartId = cartId || state.activeCartId;
        
        if (!state.carts[targetCartId]) {
          state.carts[targetCartId] = { ...defaultCartData };
        }
        
        const cart = state.carts[targetCartId];
        
        // Ajouter l'ID du panier à l'article pour le suivi
        const itemWithCartId = {
          ...articleWithUniqueId,
          cartId: targetCartId
        };
        
        const items = addItemWithQuantity(
          cart.items,
          itemWithCartId,
          1
        );
        
        updateCartState(cart, items, cart.combinations);
      }
    }
  }
})

// Exporter les actions
export const {
  createCart,
  createDepartment,
  setActiveCart,
  setActiveDepartment,
  removeCart,
  removeDepartment,
  addItemsToCart,
  addItemsToDepartment,
  addItemToCart,
  addItemToDepartment,
  addItemByScan,
  removeItemOrQuantity,
  removeItem,
  updateCartLanguage,
  resetCart,
  resetAllCarts
} = cartSlice.actions

// Exporter le reducer
export default cartSlice.reducer
