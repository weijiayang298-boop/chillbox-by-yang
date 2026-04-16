import React, { useEffect, useState } from 'react'
import { useInventoryStore } from '../store/inventoryStore'
import { RecipeService, IngredientUtils } from '../utils/helpers'

export default function RecipeScreen() {
  const { ingredients, loadIngredients } = useInventoryStore()
  const [recipes, setRecipes] = useState<any[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [showOnlyExpiring, setShowOnlyExpiring] = useState(false)

  useEffect(() => {
    loadIngredients()
  }, [loadIngredients])

  useEffect(() => {
    let filtered = ingredients

    if (showOnlyExpiring) {
      filtered = IngredientUtils.getExpiringIngredients(ingredients)
    }

    if (selectedIds.length > 0) {
      const selected = filtered.filter(i => selectedIds.includes(i.id))
      const suggestions = RecipeService.getRecipesSuggestions(selected)
      setRecipes(suggestions)
    } else if (showOnlyExpiring && filtered.length > 0) {
      const expiringRecipes = RecipeService.getExpiredRecipes(filtered, ingredients)
      setRecipes(expiringRecipes)
    } else {
      setRecipes([])
    }
  }, [selectedIds, showOnlyExpiring, ingredients])

  const handleToggleIngredient = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="screen">
      <div className="header">
        <h1 className="header-title">发现食谱</h1>
        <p className="header-subtitle">根据现有食材推荐菜肴</p>
      </div>

      <div className="page-content">
        {/* 清库模式 */}
        <div className="section">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={showOnlyExpiring}
              onChange={e => setShowOnlyExpiring(e.target.checked)}
            />
            <span>🎯 清库模式 - 优先推荐即将过期食材的菜谱</span>
          </label>
        </div>

        {/* 食材选择 */}
        <div className="section">
          <h3 className="section-title">选择食材</h3>
          <div className="ingredient-chips">
            {ingredients.map(ing => (
              <button
                key={ing.id}
                className={`chip ${selectedIds.includes(ing.id) ? 'active' : ''}`}
                onClick={() => handleToggleIngredient(ing.id)}
              >
                {ing.name}
              </button>
            ))}
          </div>

          {ingredients.length === 0 && (
            <p className="empty-text">还没有食材，先去库存添加一些吧</p>
          )}
        </div>

        {/* 推荐菜谱 */}
        {recipes.length > 0 && (
          <div className="section">
            <h3 className="section-title">推荐菜谱 ({recipes.length})</h3>
            {recipes.map((recipe, idx) => (
              <div key={recipe.id} className="recipe-card">
                <div className="recipe-header">
                  <h4 className="recipe-name">{recipe.name}</h4>
                  <span className="recipe-difficulty">
                    {recipe.difficulty === 'easy'
                      ? '简单'
                      : recipe.difficulty === 'medium'
                      ? '中等'
                      : '困难'}
                  </span>
                </div>

                <p className="recipe-time">⏱ {recipe.preparationTime} 分钟</p>

                <div className="recipe-section">
                  <strong>所需材料:</strong>
                  <p>{recipe.ingredients.join('、')}</p>
                </div>

                <div className="recipe-section">
                  <strong>步骤:</strong>
                  <ol className="recipe-steps">
                    {recipe.instructions.map((instr: string, i: number) => (
                      <li key={i}>{instr}</li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedIds.length === 0 && !showOnlyExpiring && (
          <div className="empty-recipes">
            <p>选择食材或启用清库模式来获取推荐</p>
          </div>
        )}

        {recipes.length === 0 &&
          (selectedIds.length > 0 || showOnlyExpiring) && (
            <div className="empty-recipes">
              <p>暂无对应菜谱推荐</p>
            </div>
          )}
      </div>
    </div>
  )
}
