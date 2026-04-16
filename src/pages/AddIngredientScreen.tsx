import React, { useState, useEffect } from 'react'
import { useInventoryStore, Ingredient } from '../store/inventoryStore'
import { DateUtils } from '../utils/helpers'

const CATEGORIES: { label: string; value: string; emoji: string }[] = [
  { label: '蔬菜', value: 'vegetable', emoji: '🥬' },
  { label: '水果', value: 'fruit', emoji: '🍎' },
  { label: '蛋白质', value: 'protein', emoji: '🍗' },
  { label: '乳制品', value: 'dairy', emoji: '🥛' },
  { label: '谷物', value: 'grain', emoji: '🌾' },
  { label: '其他', value: 'other', emoji: '📦' },
]

const UNITS = ['克', '个', '盒', '包', '斤', '升', 'ml', '根']

interface Props {
  onClose: () => void
}

export default function AddIngredientScreen({ onClose }: Props) {
  const { addIngredient } = useInventoryStore()

  const [name, setName] = useState('')
  const [category, setCategory] = useState('vegetable')
  const [quantity, setQuantity] = useState('1')
  const [unit, setUnit] = useState('个')
  const [expiryDate, setExpiryDate] = useState(DateUtils.getDefaultExpiryDate('vegetable'))
  const [notes, setNotes] = useState('')

  useEffect(() => {
    setExpiryDate(DateUtils.getDefaultExpiryDate(category))
  }, [category])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      alert('请输入食材名称')
      return
    }

    if (!quantity || parseFloat(quantity) <= 0) {
      alert('请输入有效的数量')
      return
    }

    const newIngredient: Omit<Ingredient, 'id'> = {
      name: name.trim(),
      category: category as any,
      quantity: parseFloat(quantity),
      unit,
      expiryDate,
      purchaseDate: new Date().toISOString().split('T')[0],
      notes: notes.trim() || undefined,
    }

    addIngredient(newIngredient)
    alert(`已添加 "${name}" 到库存`)

    setName('')
    setCategory('vegetable')
    setQuantity('1')
    setUnit('个')
    setNotes('')
    setExpiryDate(DateUtils.getDefaultExpiryDate('vegetable'))

    onClose()
  }

  const selectedCategory = CATEGORIES.find(c => c.value === category)

  return (
    <div className="screen">
      <div className="header">
        <h1 className="header-title">添加食材</h1>
        <p className="header-subtitle">快速录入 • 完全免费</p>
      </div>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label className="form-label">食材名称 *</label>
          <input
            type="text"
            className="form-input"
            placeholder="例如：番茄、鸡蛋、牛奶..."
            value={name}
            onChange={e => setName(e.target.value)}
            maxLength={50}
          />
        </div>

        <div className="form-group">
          <label className="form-label">分类 *</label>
          <select
            className="form-input"
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            {CATEGORIES.map(cat => (
              <option key={cat.value} value={cat.value}>
                {cat.emoji} {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-row">
          <div className="form-group" style={{ flex: 2 }}>
            <label className="form-label">数量 *</label>
            <input
              type="number"
              className="form-input"
              placeholder="0"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              step="0.1"
            />
          </div>

          <div className="form-group" style={{ flex: 1, marginLeft: '12px' }}>
            <label className="form-label">单位 *</label>
            <select
              className="form-input"
              value={unit}
              onChange={e => setUnit(e.target.value)}
            >
              {UNITS.map(u => (
                <option key={u} value={u}>{u}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">保质期</label>
          <input
            type="date"
            className="form-input"
            value={expiryDate}
            onChange={e => setExpiryDate(e.target.value)}
          />
          <small className="form-hint">
            {DateUtils.getRemainingTimeText(expiryDate)}
          </small>
        </div>

        <div className="form-group">
          <label className="form-label">备注（可选）</label>
          <textarea
            className="form-input"
            placeholder="例如：放在冷冻室、需要解冻..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            maxLength={100}
            rows={3}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            ✓ 添加到库存
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            取消
          </button>
        </div>
      </form>
    </div>
  )
}
