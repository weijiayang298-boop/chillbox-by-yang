import { create } from 'zustand'

export interface Ingredient {
  id: string
  name: string
  quantity: number
  unit: string
  expiryDate: string
  purchaseDate: string
  category: 'vegetable' | 'fruit' | 'protein' | 'dairy' | 'grain' | 'other'
  notes?: string
}

interface InventoryStore {
  ingredients: Ingredient[]
  addIngredient: (ingredient: Omit<Ingredient, 'id'>) => void
  removeIngredient: (id: string) => void
  updateIngredient: (id: string, updates: Partial<Ingredient>) => void
  consumeIngredient: (id: string) => void
  loadIngredients: () => void
}

const STORAGE_KEY = 'freshkeep_ingredients'

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  ingredients: [],

  addIngredient: (ingredient) => {
    const id = `${Date.now()}`
    const newIngredient = { ...ingredient, id }
    const current = get().ingredients
    const updated = [...current, newIngredient]

    set({ ingredients: updated })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  },

  removeIngredient: (id) => {
    const updated = get().ingredients.filter(i => i.id !== id)
    set({ ingredients: updated })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  },

  updateIngredient: (id, updates) => {
    const updated = get().ingredients.map(i =>
      i.id === id ? { ...i, ...updates } : i
    )
    set({ ingredients: updated })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
  },

  consumeIngredient: (id) => {
    get().removeIngredient(id)
  },

  loadIngredients: () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (data) {
        set({ ingredients: JSON.parse(data) })
      }
    } catch (error) {
      console.error('Failed to load ingredients:', error)
    }
  },
}))
