import React, { useEffect } from 'react'
import { useInventoryStore } from '../store/inventoryStore'
import { DateUtils, IngredientUtils } from '../utils/helpers'

export default function InventoryScreen() {
  const { ingredients, consumeIngredient, removeIngredient, loadIngredients } = useInventoryStore()

  useEffect(() => {
    loadIngredients()
  }, [loadIngredients])

  const sorted = IngredientUtils.sortByExpiry(ingredients)
  const grouped = IngredientUtils.groupByStatus(sorted)

  const handleConsume = (id: string) => {
    if (confirm('确认标记为已消耗？')) {
      consumeIngredient(id)
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('确认删除？')) {
      removeIngredient(id)
    }
  }

  return (
    <div className="screen">
      <div className="header">
        <h1 className="header-title">鲜食库存</h1>
        <p className="header-subtitle">总计 {ingredients.length} 种食材</p>
      </div>

      {ingredients.length === 0 ? (
        <div className="empty-state">
          <p className="empty-text">还没有食材呢</p>
          <p className="empty-subtext">点击下方 + 按钮添加</p>
        </div>
      ) : (
        <div className="list-container">
          {/* 即将过期 */}
          {grouped.warning.length > 0 && (
            <div className="section">
              <div className="section-header">
                <div className="section-indicator warning"></div>
                <h3 className="section-title">⚠️ 即将过期</h3>
              </div>
              {grouped.warning.map(item => (
                <IngredientCard
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {/* 已过期 */}
          {grouped.expired.length > 0 && (
            <div className="section">
              <div className="section-header">
                <div className="section-indicator expired"></div>
                <h3 className="section-title">🗑 已过期</h3>
              </div>
              {grouped.expired.map(item => (
                <IngredientCard
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}

          {/* 新鲜食材 */}
          {grouped.fresh.length > 0 && (
            <div className="section">
              <div className="section-header">
                <div className="section-indicator fresh"></div>
                <h3 className="section-title">✓ 新鲜食材</h3>
              </div>
              {grouped.fresh.map(item => (
                <IngredientCard
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function IngredientCard({ item, onConsume, onDelete }: any) {
  const status = DateUtils.getStatus(item.expiryDate)
  const statusColor =
    status === 'fresh'
      ? '#10B981'
      : status === 'warning'
      ? '#F59E0B'
      : '#EF4444'

  return (
    <div className="ingredient-card" style={{ borderLeftColor: statusColor }}>
      <div className="card-content">
        <div className="card-header">
          <h4 className="ingredient-name">{item.name}</h4>
          <span className="status-badge" style={{ backgroundColor: statusColor }}>
            {DateUtils.getRemainingTimeText(item.expiryDate)}
          </span>
        </div>

        <p className="card-info">数量: {item.quantity}{item.unit}</p>
        <p className="card-info">保质期至: {DateUtils.formatDate(item.expiryDate)}</p>

        {item.notes && (
          <p className="card-notes">备注: {item.notes}</p>
        )}
      </div>

      <div className="card-actions">
        <button
          className="action-btn consume-btn"
          onClick={() => onConsume(item.id)}
          title="标记已消耗"
        >
          ✓
        </button>
        <button
          className="action-btn delete-btn"
          onClick={() => onDelete(item.id)}
          title="删除"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
