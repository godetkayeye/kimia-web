'use client'

import { EmptyProductBoxIcon, Button, Title, Text, Tooltip } from 'rizzui'
import toast from 'react-hot-toast'
import { PriceCalculation } from '@/app/shared/point-of-sale/pos-drawer-view'
import POSOrderProductsTwo from '@/app/shared/point-of-sale/pos-order-products-two'
import { useTranslations } from 'next-intl'
import OrderModalView from '@shared/point-of-sale/modal/order-modal'
import { useCreateOrderMutation } from '@core/services/orderQuery'
import { PaymentGateway, PaymentMethod } from '@core/config/enums'
import { ArticleDepartment } from '@core/types/article-department'
import { useCart } from '@/store/quick-cart/cart.context'
import { useModal } from '@shared/modal-views/use-modal'
import useOrganization from '@/hooks/use-organization'
import TrashIcon from '@core/components/atoms/trash'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import { useGetDepartmentsQuery } from '@core/services/departmentQuery'

type PosSidebarProps = {
    simpleBarClassName?: string;
    orderedItems: ArticleDepartment[];
    isStuck?: boolean;
};

function PostSidebar(
    {
        simpleBarClassName,
        orderedItems,
        isStuck = false,
    }: PosSidebarProps
) {
    const t = useTranslations('')
    const {
        total, items, resetCart, activeCartId,
        activeDepartmentId
    } = useCart()
    const { openModal, closeModal } = useModal()
    const [createOrder, { isLoading }] = useCreateOrderMutation()
    const { currentCurrency } = useOrganization()
    const currentDepartment = useSelector((state: RootState) => state.selections.selectedDepartment)

    // Récupérer l'ID de la table sélectionnée depuis le state Redux
    const selectedTableId = useSelector((state: RootState) => state.cart?.meta?.table as string | undefined)
    // @ts-ignore
    const { data: bookableDepartments = [], isLoading: isDepartmentsLoading } = useGetDepartmentsQuery({ isBookable: true })

    console.log('activeDepartmentId', activeDepartmentId)

    async function handleOrder(e: React.FormEvent) {
        e.preventDefault()
        try {
            const orderData = {
                items: items.map((item: ArticleDepartment) => ({
                    article: `api/article_departments/${item.id}`,
                    quantity: item.quantity
                })),
                paymentMethod: PaymentMethod.CASH_ON_DELIVERY,
                currency: `api/currencies/${currentCurrency?.id}`,
                department: `api/departments/${currentDepartment.id}`,
                ...(activeDepartmentId !== undefined && {bookedDepartment:  `api/departments/${activeDepartmentId}`}),
                ...(selectedTableId && { table: selectedTableId })
            }

            console.log('orderData', orderData)
            // @ts-ignore
            const result = await createOrder(orderData).unwrap()

            if (result) {
                resetCart()
            }

            toast.success(<Text as="b">{t('pos.order.message.success')}</Text>)
        } catch (error) {
            // Gérer l'erreur (par exemple, afficher un message d'erreur)
            toast.error(<Text as="b">{t('pos.order.message.error')}</Text>)
            console.error('Erreur lors de la création de la commande:', error)
        }
    }

    return (
        <div className="flex flex-col h-full">
            <div className="flex-shrink-0">
                <div className="flex items-center justify-between gap-3 px-2 py-2 lg:px-3">
                    <Title as="h5" className="font-semibold">
                        {activeDepartmentId
                            ? bookableDepartments.find(dept => dept.id === activeDepartmentId)?.name || activeDepartmentId
                            : activeCartId === 'default'
                                ? t('pos.order.custom')
                                : activeCartId
                        }
                    </Title>

                    {orderedItems?.length > 0 && (
                        <Tooltip content={t('pos.order.clear')} placement="top-end">
                            <Button variant="outline" size="sm" onClick={() => resetCart()}>
                                <TrashIcon className="h-4 w-4" />
                            </Button>
                        </Tooltip>
                    )}
                </div>
            </div>

            <div className="flex-grow overflow-auto">
                <div className="ps-5 lg:ps-7">
                    {!!orderedItems?.length && (
                        <POSOrderProductsTwo
                            orderedItems={orderedItems}
                            simpleBarClassName={simpleBarClassName}
                            showControls
                        />
                    )}
                </div>
                {!orderedItems?.length && (
                    <div className="flex h-full flex-col justify-center">
                        <span />
                        <div>
                            <EmptyProductBoxIcon className="mx-auto h-auto w-52 text-gray-400" />
                            <Title as="h5" className="mt-6 text-center">
                                {t('pos.order.emptry')}
                            </Title>
                            <Text className="mt-1 text-center">{t('pos.order.start')}</Text>
                        </div>
                    </div>
                )}
            </div>

            {!!orderedItems?.length && (
                <div 
                    className={`flex-shrink-0 sticky bottom-0 bg-white dark:bg-gray-50 ${isStuck ? 'border-t-0' : 'border-t border-gray-300'} p-2 pt-2 lg:p-5 lg:pt-3`}
                >
                    <PriceCalculation />
                    <div className="flex gap-4">
                        <Button
                            className="h-11 w-1/2"
                            isLoading={isLoading}
                            hidden={isLoading}
                            onClick={handleOrder}
                            color={'secondary'}
                        >
                            {t('pos.order.btn_memo')}
                        </Button>
                        <Button
                            hidden={isLoading}
                            className="h-11 w-1/2"
                            onClick={() => openModal({
                                    view: <OrderModalView
                                        total={total}
                                        items={items}
                                        resetCart={resetCart}
                                        closeMobileSidebar={closeModal}
                                    />,
                                    customSize: '700px'
                                }
                            )}
                        >
                            {t('pos.order.btn_buy')}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PostSidebar
