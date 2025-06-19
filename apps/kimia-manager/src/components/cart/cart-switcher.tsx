'use client'

import React, { useState, useMemo } from 'react'
import { useCart } from '@/store/quick-cart/cart.context'
import { Button, Input, Popover, Tooltip, Badge } from 'rizzui'
import ShoppingCartIcon from '@core/components/icons/shopping-cart'
import TrashIcon from '@core/components/icons/trash'
import { PiPlusBold, PiCaretDownBold } from 'react-icons/pi'
import { useModal } from '@/app/shared/modal-views/use-modal'
import cn from '@core/utils/class-names'
import { useTranslations } from 'next-intl'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'

// Composant pour le contenu du modal de création de panier
function CreateCartForm({ onSubmit }: { onSubmit: (cartId: string) => void }) {
    const [newCartId, setNewCartId] = useState('')
    const { closeModal } = useModal()
    const t = useTranslations()

    const handleSubmit = () => {
        if (newCartId.trim()) {
            onSubmit(newCartId)
            setNewCartId('')
            closeModal()
        }
    }

    return (
        <div className="m-auto p-5">
            <h3 className="mb-4 text-lg font-medium text-gray-900">{t('cart.add_new_cart')}</h3>
            <div className="flex flex-col space-y-4">
                <Input
                    placeholder={t('cart.cart_name')}
                    value={newCartId}
                    onChange={(e) => setNewCartId(e.target.value)}
                    autoFocus
                    ref={(input) => {
                        if (input) {
                            // Petit délai pour s'assurer que le modal est complètement ouvert
                            setTimeout(() => input.focus(), 100)
                        }
                    }}
                />
                <Button onClick={handleSubmit}>{t('common.text-create')}</Button>
            </div>
        </div>
    )
}

export function CartSwitcher() {
    const {
        activeCartId,
        activeDepartmentId,
        isActiveDepartment,
        availableCarts,
        availableDepartments,
        createCart,
        switchCart,
        switchDepartment,
        removeCart,
        isEmpty,
    } = useCart()

    const { openModal } = useModal()
    const [isOpen, setIsOpen] = useState(false)
    const t = useTranslations('cart')

    // Récupérer les départements réservables depuis l'API
    //@ts-ignore
    const { data: bookableDepartments = [], isLoading } = useGetDepartmentsQuery({ isBookable: true })

    // Calculer le nombre d'articles dans chaque conteneur (panier ou département)
    const containerItemCounts = useMemo(() => {
        const counts: Record<string, number> = {}

        // Compter les articles dans les paniers disponibles
        availableCarts.forEach((cart: any) => {
            counts[cart.id] = cart.totalItems || 0
        })

        // Compter les articles dans les départements disponibles
        availableDepartments.forEach((dept: any) => {
            counts[dept.id] = dept.totalItems || 0
        })

        return counts
    }, [availableCarts, availableDepartments])

    // Fonction pour obtenir le nombre d'articles d'un conteneur
    const getContainerItemCount = (containerId: string) => {
        return containerItemCounts[containerId] || 0
    }

    // Créer un nouveau panier et le définir comme actif
    const handleCreateCart = (cartId: string) => {
        createCart(cartId)
        switchCart(cartId)
    }

    // Obtenir le nom du conteneur actif à afficher
    const activeContainerName = useMemo(() => {
        if (isActiveDepartment && activeDepartmentId) {
            const bookableDept = bookableDepartments.find(dept => dept.id === activeDepartmentId)
            return bookableDept?.name || activeDepartmentId
        } else {
            return activeCartId === 'default' ? t('default_cart') : activeCartId
        }
    }, [activeCartId, activeDepartmentId, isActiveDepartment, availableDepartments, bookableDepartments])

    let inputClass = 'flex cursor-pointer items-center justify-between rounded-md px-3 p-2 hover:bg-gray-150 dark:hover:bg-gray-100 text-xs text-gray-900 dark:text-light-900 gap-2'

    return (
        <div className={'w-[250px] flex items-center gap-2 px-2 py-1.5 rounded-xl border border-gray-300'}>
                <span
                    style={{ backgroundColor: '#76b1f4' }}
                    className={'flex rounded-lg p-2.5 text-gray-0 dark:text-gray-900'}
                >
                    <ShoppingCartIcon className="h-auto w-[30px]" />
                </span>
            <div className="space-y-1 w-full">
                <div className="w-full flex gap-2">
                    <h3 className="text-xs font-medium text-gray-500">
                        {t('available_carts')} ({availableCarts.length})
                    </h3>
                </div>

                <div className="flex gap-2 w-full">
                    <Popover
                        isOpen={isOpen}
                        setIsOpen={setIsOpen}
                        shadow="sm"
                        placement="bottom-start"
                    >
                        <Popover.Trigger>
                            <Button
                                variant="outline"
                                size="sm"
                                className="flex w-full items-center justify-between"
                            >
                                    <span className="mr-2">
                                         {activeContainerName}
                                    </span>
                                <PiCaretDownBold className="h-3 w-3" />
                            </Button>
                        </Popover.Trigger>
                        <Popover.Content
                            className="z-[9999] dark:bg-gray-100 [&>svg]:dark:fill-gray-100 min-w-[200px] m-0 p-0">
                            <div className="flex flex-col">
                                {/* Section des paniers */}
                                <div className="p-2">
                                    <div className="text-[10px] font-light text-gray-500">
                                        {t('carts')}
                                    </div>
                                    {availableCarts.map((cart: any) => {
                                        const itemCount = getContainerItemCount(cart.id)
                                        const isActive = !isActiveDepartment && activeCartId === cart.id

                                        return (
                                            <div
                                                key={cart.id}
                                                className={cn(
                                                    inputClass,
                                                    isActive && 'bg-gray-100 dark:bg-gray-200'
                                                )}
                                                onClick={() => {
                                                    switchCart(cart.id)
                                                    setIsOpen(false)
                                                }}
                                            >
                                                <div className="flex justify-between w-full gap-2">
                                                    <span>
                                                        {cart.id === 'default'
                                                            ? t('default_cart')
                                                            : cart.id
                                                        }
                                                    </span>
                                                    {itemCount > 0 && (
                                                        <Badge color="secondary" size="sm">
                                                            {itemCount}
                                                        </Badge>
                                                    )}
                                                </div>
                                                {availableCarts.length > 1 && cart.id !== 'default' && (
                                                    <div>
                                                        <button
                                                            className="text-red-500 hover:text-red-700"
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                removeCart(cart.id)
                                                                if (activeCartId === cart.id) {
                                                                    switchCart('default')
                                                                }
                                                            }}
                                                            title={t('remove_cart')}
                                                            disabled={isActive && isEmpty}
                                                        >
                                                            <TrashIcon className="h-4 w-4" />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Section des départements réservables */}
                                {bookableDepartments.length > 0 && (
                                    <div className="p-2 border-t border-gray-300">
                                        <div className="text-[10px] font-light text-gray-500">
                                            {t('bookable_departments')}
                                        </div>
                                        {bookableDepartments.map((department) => {
                                            const deptId = department.id
                                            const itemCount = getContainerItemCount(deptId)
                                            const isActive = isActiveDepartment && activeDepartmentId === deptId

                                            return (
                                                <div
                                                    key={deptId}
                                                    className={cn(
                                                        inputClass,
                                                        isActive && 'bg-gray-100 dark:bg-gray-200'
                                                    )}
                                                    onClick={() => {
                                                        switchDepartment(deptId)
                                                        setIsOpen(false)
                                                    }}
                                                >
                                                    <div className="flex justify-between w-full gap-2">
                                                        <span>{department.name}</span>
                                                        <div>
                                                            {department.isBooked && (
                                                                <Badge color="warning" size="sm">
                                                                    en cours
                                                                </Badge>
                                                            )}
                                                            {itemCount > 0 && (
                                                                <Badge color="secondary" size="sm">
                                                                    {itemCount}
                                                                </Badge>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })}
                                    </div>
                                )}
                            </div>
                        </Popover.Content>
                    </Popover>

                    <Tooltip content={t('add_cart')} placement="top-end">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() =>
                                openModal({
                                    view: <CreateCartForm onSubmit={handleCreateCart} />,
                                    customSize: '400px'
                                })
                            }
                        >
                            <PiPlusBold className="" />
                        </Button>
                    </Tooltip>
                </div>
            </div>
        </div>
    )
}
