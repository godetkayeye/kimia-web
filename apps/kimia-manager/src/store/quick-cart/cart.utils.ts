import { ArticleDepartment } from '@core/types/article-department';
import { ArticleCombination } from '@core/types/article';

// Interface pour les données du panier ou département
export interface CartData {
  items: ArticleDepartment[];
  combinations: ArticleCombination[];
  isEmpty: boolean;
  totalItems: number;
  totalUniqueItems: number;
  total: number;
  subTotal: number;
  tax?: number;
  meta?: Record<string, any>;
}

/**
 * Ajoute un article avec une quantité spécifiée
 */
export function addItemWithQuantity(
  items: ArticleDepartment[],
  item: ArticleDepartment,
  quantity: number
) {
  if (quantity <= 0) {
    throw new Error("La quantité ne peut pas être nulle ou négative");
  }

  const existingItemIndex = items.findIndex(
    (existingItem) => existingItem.id === item.id
  );

  if (existingItemIndex > -1) {
    const newItems = [...items];
    newItems[existingItemIndex].quantity = (newItems[existingItemIndex].quantity || 0) + quantity;
    return newItems;
  }
  return [...items, { ...item, quantity }];
}

/**
 * Supprime un article ou réduit sa quantité
 */
export function removeItemOrQuantityUtils(
  items: ArticleDepartment[],
  id: string | number,
  quantity: number = 1
): ArticleDepartment[] {
  if (!Array.isArray(items)) {
    console.warn('removeItemOrQuantity: items is not an array', items);
    return [];
  }
  
  try {
    return items.reduce((acc: ArticleDepartment[], item) => {
      // Vérifier si l'ID correspond (en tenant compte des types string/number)
      const itemId = typeof item.id === 'string' ? item.id : String(item.id);
      const targetId = typeof id === 'string' ? id : String(id);
      
      if (itemId === targetId) {
        const newQuantity = (item.quantity || 0) - quantity;
        return newQuantity > 0
          ? [...acc, { ...item, quantity: newQuantity }]
          : acc;
      }
      return [...acc, item];
    }, []);
  } catch (error) {
    console.error('Error in removeItemOrQuantity:', error);
    return [...items]; // Retourner une copie du tableau original en cas d'erreur
  }
}

/**
 * Supprime complètement un article
 */
export function removeItemUtils(
  items: ArticleDepartment[],
  id: string | number
) {
  return items.filter((item) => item.id !== id);
}

/**
 * Récupère un article par son ID
 */
export function getItem(
  items: ArticleDepartment[],
  id: string
) {
  return items.find((item) => item.id === id);
}

/**
 * Vérifie si un article est en stock
 */
export function inStock(
  items: ArticleDepartment[],
  id: string
) {
  const item = getItem(items, id);
  if (item && item.stock !== undefined) {
    return (item.quantity || 0) < item.stock;
  }
  return true; // Par défaut, considérer en stock si pas d'info
}

/**
 * Calcule le nombre total d'articles
 */
export function calculateTotalItems(
  items: ArticleDepartment[]
) {
  return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
}

/**
 * Calcule le nombre d'articles uniques
 */
export function calculateUniqueItems(
  items: ArticleDepartment[]
) {
  return items.length;
}

/**
 * Calcule le montant total
 */
export function calculateTotal(
  items: ArticleDepartment[]
) {
  return items.reduce((total, item) => {
    const price = item.salePrice || item.price || 0;
    return total + price * (item.quantity || 0);
  }, 0);
}

interface PriceValues {
  totalAmount: number;
  tax: number;
  shipping_charge: number;
}
export const calculatePaidTotal = (
  { totalAmount, tax, shipping_charge }: PriceValues,
  discount?: number
) => {
  let paidTotal = totalAmount + tax + shipping_charge;
  if (discount) {
    paidTotal = paidTotal - discount;
  }
  return paidTotal;
};

/**
 * Met à jour l'état du panier ou département
 */
export function updateCartState(
  cart: CartData,
  items: ArticleDepartment[],
  combinations: ArticleCombination[] = []
) {
  // Mettre à jour les articles et combinaisons
  cart.items = items;
  cart.combinations = combinations;
  
  // Mettre à jour les indicateurs
  cart.isEmpty = items.length === 0 && combinations.length === 0;
  
  // Calculer les totaux
  cart.totalItems = calculateTotalItems(items) + combinations.length;
  cart.totalUniqueItems = calculateUniqueItems(items) + combinations.length;
  
  // Calculer les montants
  cart.total = calculateTotal(items);
  cart.subTotal = cart.total;
  
  // Ajouter le montant des combinaisons si nécessaire
  if (combinations.length > 0) {
    const combinationsTotal = combinations.reduce((total, combination) => {
      const price = combination.category.combinationAmount || 0;
      const quantity = combination.quantity || 1;
      return total + (price * quantity);
    }, 0);
    
    cart.total += combinationsTotal;
    cart.subTotal += combinationsTotal;
  }
}

/**
 * Fonction pour ajouter une combinaison au panier
 * @param combinations Combinaisons actuelles
 * @param combination Nouvelle combinaison à ajouter
 * @returns Nouvelles combinaisons
 */
export function addCombination(
  combinations: ArticleCombination[],
  combination: ArticleCombination
) {
  const existingIndex = combinations.findIndex(c => c.id === combination.id);
  
  if (existingIndex > -1) {
    const newCombinations = [...combinations];
    newCombinations[existingIndex].quantity = (newCombinations[existingIndex].quantity || 1) + 1;
    return newCombinations;
  }
  
  return [...combinations, { ...combination, quantity: 1 }];
}

/**
 * Fonction pour supprimer une combinaison du panier
 * @param combinations Combinaisons actuelles
 * @param id ID de la combinaison à supprimer
 * @returns Nouvelles combinaisons
 */
export function removeCombination(
  combinations: ArticleCombination[],
  id: string | number
) {
  return combinations.filter(c => c.id !== id);
}

/**
 * Fonction pour obtenir une combinaison par son ID
 * @param combinations Combinaisons actuelles
 * @param id ID de la combinaison à trouver
 * @returns Combinaison trouvée ou undefined
 */
export function getCombination(
  combinations: ArticleCombination[],
  id: string | number
) {
  return combinations.find(c => c.id === id);
}
