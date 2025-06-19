import { BARCODE_SCANNED, BARCODE_SCANNING } from 'react-usb-barcode-scanner'
import { addItemByScan } from '@/store/cart'

export const barcodeScannerMiddleware = (store: any) => (next: any) => (action: any) => {
    if (action.type === BARCODE_SCANNED) {
        const state = store.getState()
        
        // Récupérer les articles depuis le state RTK Query
        // Trouver la clé de requête la plus récente pour getArticleDepartments
        const articlesQueryCache = state.articleDepartmentQuery?.queries || {}
        const queryKeys = Object.keys(articlesQueryCache)
        
        // Chercher la requête getArticleDepartments la plus récente avec des données
        let articles = []
        for (const key of queryKeys) {
            if (key.startsWith('getArticleDepartments')) {
                const queryData = articlesQueryCache[key]?.data
                if (queryData && Array.isArray(queryData)) {
                    articles = queryData
                    break
                }
            }
        }
        
        // Si aucune donnée n'est trouvée, essayer de récupérer depuis le cache
        if (articles.length === 0) {
            const cachedData = state.articleDepartmentQuery?.provided?.['ArticleDepartment']
            if (cachedData && Array.isArray(cachedData)) {
                articles = cachedData
            }
        }

        const barcode = action.payload.data
        const cartId = state.cart?.activeCartId
        const departmentId = state.cart?.activeDepartmentId

        // @ts-ignore
        store.dispatch(addItemByScan({ barcode, articles, cartId, departmentId }))
    }

    if (action.type === BARCODE_SCANNING)
        console.log('Scanning')

    return next(action)
}