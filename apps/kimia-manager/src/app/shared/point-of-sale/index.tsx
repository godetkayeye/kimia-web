'use client'

import { useState, useEffect, useRef } from 'react'
import POSProductCategory from '@/app/shared/point-of-sale/pos-product-category'
import POSArticlesFeed from '@/app/shared/point-of-sale/pos-product-feed'
import PostSidebar from './pos-sidebar'
import cn from '@core/utils/class-names'
import { useCart } from '@/store/quick-cart/cart.context'

export default function POSPageView() {
    const { items } = useCart()
    const [isStuck, setIsStuck] = useState(false)
    const sidebarRef = useRef<HTMLDivElement>(null)
    const stickyTriggerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Fonction pour déterminer la hauteur du header en fonction de la taille de l'écran
        const getHeaderHeight = () => {
            // Valeurs basées sur les breakpoints Tailwind dans votre configuration
            if (window.innerWidth >= 1536) { // 2xl
                return 88 // Hauteur du header pour 2xl et au-dessus
            } else {
                return 74 // Hauteur du header pour les écrans plus petits
            }
        }

        const handleScroll = () => {
            const scrollPosition = window.scrollY
            const headerHeight = getHeaderHeight()
            // Activer isStuck lorsque le défilement dépasse la hauteur du header
            setIsStuck(scrollPosition >= headerHeight)
        }
        
        // Ajouter les écouteurs d'événements
        window.addEventListener('scroll', handleScroll)
        window.addEventListener('resize', handleScroll)
        
        // Vérifier l'état initial
        handleScroll()
        
        // Nettoyer les écouteurs d'événements lors du démontage
        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)
        }
    }, [])

    return (
        <div className="grid grid-cols-12 gap-6 @container xl:min-h-[745px]">
            {/* Élément invisible qui sert de déclencheur pour détecter quand le sidebar devient sticky */}
            <div
                ref={stickyTriggerRef}
                className="absolute top-[73px] xl:top-[73px] 2xl:top-[87px] h-1 w-full pointer-events-none opacity-0"
            />

            <div
                className={cn(
                    'col-span-full',
                    !!items?.length && 'xl:col-span-8 2xl:col-span-9'
                )}
            >
                <div
                    className="sticky mb-6 flex items-center justify-between gap-3 xl:top-[74px] 2xl:top-[88px] z-[1] bg-gray-0/95 p-4 backdrop-blur-xl dark:bg-gray-50/50">
                    <POSProductCategory />
                </div>
                <POSArticlesFeed />
            </div>
            {!!items?.length && (
                <aside
                    ref={sidebarRef}
                    className={cn('sticky top-[74px] xl:top-[74px] 2xl:top-[88px] self-start border-l border-muted',
                        'xl:col-span-4 2xl:col-span-3 z-10 bg-white dark:bg-gray-50 h-[calc(100vh-74px)] xl:h-[calc(100vh-74px)]',
                        '2xl:h-[calc(100vh-88px)] xl:-mr-3 2xl:-mr-4 3xl:-mr-5 4xl:-mr-6',
                        isStuck ? 'border-t-0' : 'border-t border-gray-300 rounded-tl-lg'
                    )}
                >
                    <PostSidebar
                        orderedItems={items}
                        simpleBarClassName="max-h-[calc(100vh-250px)]"
                        isStuck={isStuck}
                    />
                </aside>
            )}
        </div>
    )
}