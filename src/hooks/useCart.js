import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      
      addItem: (product, quantity = 1, priceType = 'retail') => {
        const { items } = get()
        const price = priceType === 'wholesale' ? product.wholesale_price : product.retail_price
        const existingItem = items.find(item => 
          item.id === product.id && item.priceType === priceType
        )
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === product.id && item.priceType === priceType
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          })
        } else {
          set({
            items: [...items, {
              ...product,
              quantity,
              priceType,
              unitPrice: price,
              totalPrice: price * quantity
            }]
          })
        }
      },
      
      removeItem: (productId, priceType) => {
        set({
          items: get().items.filter(item => 
            !(item.id === productId && item.priceType === priceType)
          )
        })
      },
      
      updateQuantity: (productId, priceType, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, priceType)
          return
        }
        
        set({
          items: get().items.map(item =>
            item.id === productId && item.priceType === priceType
              ? { ...item, quantity, totalPrice: item.unitPrice * quantity }
              : item
          )
        })
      },
      
      clearCart: () => set({ items: [] }),
      
      toggleCart: () => set({ isOpen: !get().isOpen }),
      
      getTotal: () => {
        return get().items.reduce((total, item) => total + item.totalPrice, 0)
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0)
      }
    }),
    {
      name: 'istores-cart',
      partialize: (state) => ({ items: state.items })
    }
  )
)