'use client'

import React, { createContext, useContext, useMemo, useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
    createCart as createCartAction,
    createDepartment as createDepartmentAction,
    setActiveCart as setActiveCartAction,
    setActiveDepartment as setActiveDepartmentAction,
    removeCart as removeCartAction,
    removeDepartment as removeDepartmentAction,
    addItemsToCart as addItemsToCartAction,
    addItemsToDepartment as addItemsToDepartmentAction,
    addItemToCart as addItemToCartAction,
    addItemToDepartment as addItemToDepartmentAction,
    removeItemOrQuantity as removeItemOrQuantityAction,
    removeItem as removeItemAction,
    updateCartLanguage as updateCartLanguageAction,
    resetCart as resetCartAction,
    resetAllCarts as resetAllCartsAction,
    addItemByScan as addItemByScanAction
} from './cart.reducer'
import { ArticleDepartment } from '@core/types/article-department'
import { getItem, inStock } from './cart.utils'

// Créer le contexte
const cartContext = createContext<any>({})

// Hook personnalisé pour utiliser le contexte
export const useCart = () => {
    const context = useContext(cartContext)
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}

// Fournisseur du contexte
export const CartProvider: React.FC<{ children: React.ReactNode, cartKey?: string }> = (
    {
        children,
        cartKey = 'default'
    }) => {
    // Utiliser le state Redux
    const state = useSelector((state: any) => state.cart)
    const dispatch = useDispatch()

    // Charger les données du panier depuis localStorage au démarrage
    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const savedCart = localStorage.getItem(cartKey)
                if (savedCart) {
                    const parsedCart = JSON.parse(savedCart)
                    // Restaurer l'état du panier depuis localStorage
                    if (parsedCart.carts) {
                        Object.keys(parsedCart.carts).forEach(id => {
                            dispatch(createCartAction({ cartId: id }))
                            if (parsedCart.carts[id].items.length > 0) {
                                dispatch(addItemsToCartAction({
                                    items: parsedCart.carts[id].items,
                                    cartId: id
                                }))
                            }
                        })
                    }

                    // Restaurer l'état des départements depuis localStorage
                    if (parsedCart.departments) {
                        Object.keys(parsedCart.departments).forEach(id => {
                            dispatch(createDepartmentAction({ departmentId: id }))
                            if (parsedCart.departments[id].items.length > 0) {
                                dispatch(addItemsToDepartmentAction({
                                    items: parsedCart.departments[id].items,
                                    departmentId: id
                                }))
                            }
                        })
                    }

                    // Restaurer les IDs actifs
                    if (parsedCart.activeCartId) {
                        dispatch(setActiveCartAction({ cartId: parsedCart.activeCartId }))
                    }

                    if (parsedCart.activeDepartmentId) {
                        dispatch(setActiveDepartmentAction({ departmentId: parsedCart.activeDepartmentId }))
                    }
                }
            } catch (error) {
                console.error('Error loading cart from localStorage:', error)
            }
        }
    }, [dispatch, cartKey])

    // Sauvegarder les données du panier dans localStorage à chaque changement
    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const cartToSave = {
                    carts: state.carts,
                    departments: state.departments,
                    activeCartId: state.activeCartId,
                    activeDepartmentId: state.activeDepartmentId
                }
                localStorage.setItem(cartKey, JSON.stringify(cartToSave))
            } catch (error) {
                console.error('Error saving cart to localStorage:', error)
            }
        }
    }, [state, cartKey])

    // Obtenir le conteneur actif (département ou panier)
    const activeContainer = useMemo(() => {
        // Priorité au département actif s'il existe
        if (state.activeDepartmentId && state.departments[state.activeDepartmentId]) {
            return {
                ...state.departments[state.activeDepartmentId],
                id: state.activeDepartmentId,
                isDepartment: true
            }
        }

        // Sinon, utiliser le panier actif
        return {
            ...state.carts[state.activeCartId],
            id: state.activeCartId,
            isDepartment: false
        }
    }, [state.activeCartId, state.activeDepartmentId, state.carts, state.departments])

    // Ajouter une propriété isActiveDepartment au state
    const isActiveDepartment = useMemo(() => {
        return !!activeContainer?.isDepartment
    }, [activeContainer])

    // Obtenir la liste des paniers disponibles
    const availableCarts = useMemo(() => {
        return Object.keys(state.carts).map(cartId => ({
            id: cartId,
            ...state.carts[cartId],
            isDepartment: false
        }))
    }, [state.carts])

    // Obtenir la liste des départements disponibles
    const availableDepartments = useMemo(() => {
        return Object.keys(state.departments).map(departmentId => ({
            id: departmentId,
            ...state.departments[departmentId],
            isDepartment: true
        }))
    }, [state.departments])

    // Créer un nouveau panier
    const createCart = useCallback((cartId: string) => {
        dispatch(createCartAction({ cartId }))
    }, [dispatch])

    // Créer un nouveau département
    const createDepartment = useCallback((departmentId: string) => {
        dispatch(createDepartmentAction({ departmentId }))
    }, [dispatch])

    // Changer de panier actif
    const switchCart = useCallback((cartId: string | null) => {
        dispatch(setActiveCartAction({ cartId }))
    }, [dispatch])

    // Changer de département actif
    const switchDepartment = useCallback((departmentId: string | null) => {
        dispatch(setActiveDepartmentAction({ departmentId }))
    }, [dispatch])

    // Supprimer un panier
    const removeCart = useCallback((cartId: string) => {
        dispatch(removeCartAction({ cartId }))
    }, [dispatch])

    // Supprimer un département
    const removeDepartment = useCallback((departmentId: string) => {
        dispatch(removeDepartmentAction({ departmentId }))
    }, [dispatch])

    // Fonction pour ajouter un article au panier
    const addItemToCart = useCallback((item: ArticleDepartment, quantity: number = 1, cartId?: string) => {
        // Utiliser le cartId spécifié ou le panier actif
        const targetId = cartId || state.activeCartId

        if (!targetId) {
            console.error('No cart ID specified and no active cart')
            return
        }

        dispatch(addItemToCartAction({
            item,
            quantity,
            cartId: targetId
        }))
    }, [dispatch, state.activeCartId])

    // Fonction pour ajouter un article au département
    const addItemToDepartment = useCallback((item: ArticleDepartment, quantity: number = 1, departmentId?: string) => {
        // Utiliser le departmentId spécifié ou le département actif
        const targetId = departmentId || state.activeDepartmentId

        if (!targetId) {
            console.error('No department ID specified and no active department')
            return
        }

        dispatch(addItemToDepartmentAction({
            item,
            quantity,
            departmentId: targetId
        }))
    }, [dispatch, state.activeDepartmentId])

    // Fonction pour ajouter plusieurs articles au panier
    const addItemsToCart = useCallback((items: ArticleDepartment[], cartId?: string) => {
        // Utiliser le cartId spécifié ou le panier actif
        const targetId = cartId || state.activeCartId

        if (!targetId) {
            console.error('No cart ID specified and no active cart')
            return
        }

        // Créer le panier s'il n'existe pas
        if (!state.carts[targetId]) {
            dispatch(createCartAction({ cartId: targetId }))
        }

        dispatch(addItemsToCartAction({
            items,
            cartId: targetId
        }))
    }, [dispatch, state.activeCartId, state.carts])

    // Fonction pour ajouter plusieurs articles au département
    const addItemsToDepartment = useCallback((items: ArticleDepartment[], departmentId?: string) => {
        // Utiliser le departmentId spécifié ou le département actif
        const targetId = departmentId || state.activeDepartmentId

        if (!targetId) {
            console.error('No department ID specified and no active department')
            return
        }

        // Créer le département s'il n'existe pas
        if (!state.departments[targetId]) {
            dispatch(createDepartmentAction({ departmentId: targetId }))
        }

        dispatch(addItemsToDepartmentAction({
            items,
            departmentId: targetId
        }))
    }, [dispatch, state.activeDepartmentId, state.departments])

    // Fonction pour supprimer un article ou réduire sa quantité
    const removeItemFromCart = useCallback((id: string | number, quantity: number = 1, containerId?: string, isDepartment?: boolean) => {
        if (isDepartment) {
            // Cibler un département
            const targetId = containerId || state.activeDepartmentId
            if (!targetId || !state.departments[targetId]) {
                console.warn(`Target department not found, cannot remove item`)
                return
            }

            dispatch(removeItemOrQuantityAction({ id, quantity, departmentId: targetId }))
        } else {
            // Cibler un panier
            const targetId = containerId || state.activeCartId
            if (!targetId || !state.carts[targetId]) {
                console.warn(`Target cart not found, cannot remove item`)
                return
            }

            dispatch(removeItemOrQuantityAction({ id, quantity, cartId: targetId }))
        }
    }, [dispatch, state.activeCartId, state.activeDepartmentId, state.carts, state.departments])

    // Fonction pour supprimer complètement un article
    const clearItemFromCart = useCallback((id: string) => {
        if (isActiveDepartment && state.activeDepartmentId) {
            // Cibler le département actif
            const targetId = state.activeDepartmentId
            if (!state.departments[targetId]) {
                console.warn(`Active department not found, cannot clear item`)
                return
            }

            dispatch(removeItemAction({ id, departmentId: targetId }))
        } else {
            // Cibler le panier actif
            const targetId = state.activeCartId
            if (!state.carts[targetId]) {
                console.warn(`Active cart not found, cannot clear item`)
                return
            }

            dispatch(removeItemAction({ id, cartId: targetId }))
        }
    }, [dispatch, state.activeCartId, state.activeDepartmentId, state.carts, state.departments, isActiveDepartment])

    // Vérifier si un article est dans le panier ou département
    const isInCart = useCallback((id: string, containerId?: string, isDepartment?: boolean) => {
        let container

        if (isDepartment) {
            // Cibler un département
            const targetId = containerId || state.activeDepartmentId
            container = targetId && state.departments[targetId]
        } else {
            // Cibler un panier
            const targetId = containerId || state.activeCartId
            container = targetId && state.carts[targetId]
        }

        // Si aucun conteneur n'est trouvé, utiliser le conteneur actif
        if (!container) {
            container = activeContainer
        }

        return !!getItem(container?.items || [], id)
    }, [state.carts, state.departments, state.activeCartId, state.activeDepartmentId, activeContainer])

    // Obtenir un article du panier ou département
    const getItemFromCart = useCallback((id: string, containerId?: string, isDepartment?: boolean) => {
        let container

        if (isDepartment) {
            // Cibler un département
            const targetId = containerId || state.activeDepartmentId
            container = targetId && state.departments[targetId]
        } else {
            // Cibler un panier
            const targetId = containerId || state.activeCartId
            container = targetId && state.carts[targetId]
        }

        // Si aucun conteneur n'est trouvé, utiliser le conteneur actif
        if (!container) {
            container = activeContainer
        }

        return getItem(container?.items || [], id)
    }, [state.carts, state.departments, state.activeCartId, state.activeDepartmentId, activeContainer])

    // Vérifier si un article est en stock
    const isInStock = useCallback((id: string, containerId?: string, isDepartment?: boolean) => {
        let container

        if (isDepartment) {
            // Cibler un département
            const targetId = containerId || state.activeDepartmentId
            container = targetId && state.departments[targetId]
        } else {
            // Cibler un panier
            const targetId = containerId || state.activeCartId
            container = targetId && state.carts[targetId]
        }

        // Si aucun conteneur n'est trouvé, utiliser le conteneur actif
        if (!container) {
            container = activeContainer
        }

        return inStock(container?.items || [], id)
    }, [state.carts, state.departments, state.activeCartId, state.activeDepartmentId, activeContainer])

    // Mettre à jour la langue du panier
    const updateCartLanguage = useCallback((language: string) => {
        dispatch(updateCartLanguageAction(language))
    }, [dispatch])

    // Réinitialiser un panier ou département
    const resetCart = useCallback(() => {
        if (isActiveDepartment && state.activeDepartmentId) {
            // Réinitialiser le département actif
            dispatch(resetCartAction({ departmentId: state.activeDepartmentId }))
        } else {
            // Réinitialiser le panier actif
            dispatch(resetCartAction({ cartId: state.activeCartId }))
        }
    }, [dispatch, state.activeCartId, state.activeDepartmentId, isActiveDepartment])

    // Réinitialiser tous les paniers et départements
    const resetAllCarts = useCallback(() => {
        dispatch(resetAllCartsAction())
    }, [dispatch])

    // Vérifier si un article est dans un département spécifique
    const isInDepartment = (id: string, departmentId: string) => {
        const departmentItems = state.departments[departmentId]?.items || []
        return departmentItems.some((item: any) => item.id === id)
    }

    // Obtenir un article d'un département spécifique
    const getItemFromDepartment = useCallback((id: string, departmentId?: string) => {
        // Utiliser le departmentId spécifié ou le département actif
        const targetId = departmentId || state.activeDepartmentId

        if (!targetId || !state.departments[targetId]) {
            return null
        }

        return getItem(state.departments[targetId].items || [], id)
    }, [state.departments, state.activeDepartmentId])

    // Supprimer un article d'un département spécifique
    const removeItemFromDepartment = useCallback((id: string | number, departmentId?: string) => {
        // Utiliser le departmentId spécifié ou le département actif
        const targetId = departmentId || state.activeDepartmentId

        if (!targetId || !state.departments[targetId]) {
            console.warn(`Target department not found, cannot remove item`)
            return
        }

        dispatch(removeItemOrQuantityAction({ id, quantity: 1, departmentId: targetId }))
    }, [dispatch, state.activeDepartmentId, state.departments])

    // Ajouter un article au conteneur actif (panier ou département)
    const addItemToActiveContainer = useCallback((item: ArticleDepartment, quantity: number = 1) => {
        if (isActiveDepartment && state.activeDepartmentId) {
            // Ajouter au département actif
            addItemToDepartment(item, quantity, state.activeDepartmentId)
        } else {
            // Ajouter au panier actif
            addItemToCart(item, quantity, state.activeCartId)
        }
    }, [addItemToCart, addItemToDepartment, state.activeCartId, state.activeDepartmentId, isActiveDepartment])

    // Supprimer un article du conteneur actif (panier ou département)
    const removeItemFromActiveContainer = useCallback((item: ArticleDepartment, quantity: number = 1) => {
        if (isActiveDepartment && state.activeDepartmentId) {
            // Supprimer du département actif
            removeItemFromDepartment(item.id, state.activeDepartmentId)
        } else {
            // Supprimer du panier actif
            removeItemFromCart(item.id, quantity, state.activeCartId, false)
        }
    }, [removeItemFromCart, removeItemFromDepartment, state.activeCartId, state.activeDepartmentId, isActiveDepartment])

    // Fonction pour ajouter un article par scan de code-barres
    const addItemByScan = useCallback((barcode: string, articles: ArticleDepartment[], cartId?: string, departmentId?: string) => {
        // Déterminer si on cible un département ou un panier
        if (departmentId || state.activeDepartmentId) {
            const targetId = departmentId || state.activeDepartmentId

            if (!targetId) {
                console.error('No department ID specified and no active department')
                return
            }

            dispatch(addItemByScanAction({
                barcode,
                articles,
                departmentId: targetId
            }))
        } else {
            const targetId = cartId || state.activeCartId

            if (!targetId) {
                console.error('No cart ID specified and no active cart')
                return
            }

            dispatch(addItemByScanAction({
                barcode,
                articles,
                cartId: targetId
            }))
        }
    }, [dispatch, state.activeCartId, state.activeDepartmentId])

    // Ajouter un article au conteneur actif (panier ou département) par scan
    const addItemToActiveContainerByScan = useCallback((barcode: string, articles: ArticleDepartment[]) => {
        if (isActiveDepartment && state.activeDepartmentId) {
            // Ajouter au département actif
            addItemByScan(barcode, articles, undefined, state.activeDepartmentId)
        } else {
            // Ajouter au panier actif
            addItemByScan(barcode, articles, state.activeCartId)
        }
    }, [addItemByScan, state.activeCartId, state.activeDepartmentId, isActiveDepartment])

    // Valeur du contexte
    const value = useMemo(
        () => ({
            // Propriétés du conteneur actif
            items: activeContainer?.items || [],
            combinations: activeContainer?.combinations || [],
            isEmpty: activeContainer?.isEmpty || true,
            totalItems: activeContainer?.totalItems || 0,
            totalUniqueItems: activeContainer?.totalUniqueItems || 0,
            total: activeContainer?.total || 0,
            subTotal: activeContainer?.subTotal || 0,
            tax: activeContainer?.tax || 0,
            meta: activeContainer?.meta || {},

            // Identifiants actifs
            activeCartId: state.activeCartId,
            activeDepartmentId: state.activeDepartmentId,

            // Indicateur si le conteneur actif est un département
            isActiveDepartment: !!activeContainer?.isDepartment,

            // Listes des conteneurs disponibles
            availableCarts,
            availableDepartments,

            // Actions de gestion des conteneurs
            createCart,
            createDepartment,
            switchCart,
            switchDepartment,
            removeCart,
            removeDepartment,

            // Actions pour les paniers
            addItemsToCart,
            addItemToCart,

            // Actions pour les départements
            addItemsToDepartment,
            addItemToDepartment,

            // Actions communes
            removeItemFromCart,
            clearItemFromCart,
            getItemFromCart,
            isInCart,
            isInStock,
            resetCart,
            resetAllCarts,
            updateCartLanguage,
            isInDepartment,
            getItemFromDepartment,
            removeItemFromDepartment,
            addItemToActiveContainer,
            removeItemFromActiveContainer,
            addItemByScan,
            addItemToActiveContainerByScan
        }),
        [
            activeContainer,
            state.activeCartId,
            state.activeDepartmentId,
            availableCarts,
            availableDepartments,
            createCart,
            createDepartment,
            switchCart,
            switchDepartment,
            removeCart,
            removeDepartment,
            addItemsToCart,
            addItemToCart,
            addItemsToDepartment,
            addItemToDepartment,
            removeItemFromCart,
            clearItemFromCart,
            getItemFromCart,
            isInCart,
            isInStock,
            resetCart,
            resetAllCarts,
            updateCartLanguage,
            isInDepartment,
            getItemFromDepartment,
            removeItemFromDepartment,
            addItemToActiveContainer,
            removeItemFromActiveContainer,
            addItemByScan,
            addItemToActiveContainerByScan
        ]
    )

    return <cartContext.Provider value={value}>{children}</cartContext.Provider>
}
