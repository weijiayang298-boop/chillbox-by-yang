import React, { useState, useEffect } from 'react'
import { useInventoryStore } from './store/inventoryStore'
import './styles/index.css'
import InventoryScreen from './pages/InventoryScreen'
import AddIngredientScreen from './pages/AddIngredientScreen'
import RecipeScreen from './pages/RecipeScreen'
import SettingsScreen from './pages/SettingsScreen'

type Page = 'inventory' | 'add' | 'recipe' | 'settings'

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('inventory')
  const { loadIngredients } = useInventoryStore()

  useEffect(() => {
    loadIngredients()
  }, [loadIngredients])

  const renderPage = () => {
    switch (currentPage) {
      case 'inventory':
        return <InventoryScreen />
      case 'add':
        return <AddIngredientScreen onClose={() => setCurrentPage('inventory')} />
      case 'recipe':
        return <RecipeScreen />
      case 'settings':
        return <SettingsScreen />
      default:
        return <InventoryScreen />
    }
  }

  return (
    <div className="app">
      <div className="app-content">
        {renderPage()}
      </div>

      <nav className="bottom-nav">
        <button
          className={`nav-item ${currentPage === 'inventory' ? 'active' : ''}`}
          onClick={() => setCurrentPage('inventory')}
          title="库存"
        >
          <span className="nav-icon">🥘</span>
          <span className="nav-label">库存</span>
        </button>

        <button
          className="nav-item add-btn"
          onClick={() => setCurrentPage('add')}
          title="添加食材"
        >
          <span className="add-icon">+</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'recipe' ? 'active' : ''}`}
          onClick={() => setCurrentPage('recipe')}
          title="食谱"
        >
          <span className="nav-icon">📖</span>
          <span className="nav-label">食谱</span>
        </button>

        <button
          className={`nav-item ${currentPage === 'settings' ? 'active' : ''}`}
          onClick={() => setCurrentPage('settings')}
          title="设置"
        >
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">设置</span>
        </button>
      </nav>
    </div>
  )
}
