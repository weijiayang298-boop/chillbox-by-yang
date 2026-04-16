export class DateUtils {
  /**
   * 获取默认保质期日期
   */
  static getDefaultExpiryDate(category: string): string {
    const DEFAULT_EXPIRY_DAYS: Record<string, number> = {
      vegetable: 5,
      fruit: 7,
      protein: 3,
      dairy: 10,
      grain: 30,
      other: 7,
    }
    
    const days = DEFAULT_EXPIRY_DAYS[category] || 7
    const date = new Date()
    date.setDate(date.getDate() + days)
    return date.toISOString().split('T')[0]
  }

  /**
   * 计算剩余天数
   */
  static getDaysUntilExpiry(expiryDate: string): number {
    const expiry = new Date(expiryDate)
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    expiry.setHours(0, 0, 0, 0)

    const diff = expiry.getTime() - today.getTime()
    return Math.ceil(diff / (1000 * 3600 * 24))
  }

  /**
   * 获取新鲜度状态
   */
  static getStatus(expiryDate: string): 'fresh' | 'warning' | 'expired' {
    const daysLeft = this.getDaysUntilExpiry(expiryDate)

    if (daysLeft < 0) return 'expired'
    if (daysLeft <= 2) return 'warning'
    return 'fresh'
  }

  /**
   * 格式化日期为中文
   */
  static formatDate(dateString: string): string {
    const date = new Date(dateString)
    const month = date.getMonth() + 1
    const day = date.getDate()
    return `${month}月${day}日`
  }

  /**
   * 获取剩余时间文本
   */
  static getRemainingTimeText(expiryDate: string): string {
    const daysLeft = this.getDaysUntilExpiry(expiryDate)

    if (daysLeft < 0) return '已过期'
    if (daysLeft === 0) return '今日过期'
    if (daysLeft === 1) return '明日过期'
    return `剩${daysLeft}天`
  }
}

export class IngredientUtils {
  /**
   * 按保质期排序（最快过期的在前）
   */
  static sortByExpiry(ingredients: any[]): any[] {
    return [...ingredients].sort((a, b) => {
      const daysA = DateUtils.getDaysUntilExpiry(a.expiryDate)
      const daysB = DateUtils.getDaysUntilExpiry(b.expiryDate)
      return daysA - daysB
    })
  }

  /**
   * 获取即将过期的食材（1-2天内）
   */
  static getExpiringIngredients(ingredients: any[]): any[] {
    return ingredients.filter(ing => {
      const daysLeft = DateUtils.getDaysUntilExpiry(ing.expiryDate)
      return 0 <= daysLeft && daysLeft <= 2
    })
  }

  /**
   * 按新鲜度分类
   */
  static groupByStatus(ingredients: any[]): {
    fresh: any[]
    warning: any[]
    expired: any[]
  } {
    return {
      fresh: ingredients.filter(
        ing => DateUtils.getStatus(ing.expiryDate) === 'fresh'
      ),
      warning: ingredients.filter(
        ing => DateUtils.getStatus(ing.expiryDate) === 'warning'
      ),
      expired: ingredients.filter(
        ing => DateUtils.getStatus(ing.expiryDate) === 'expired'
      ),
    }
  }
}

export interface Recipe {
  id: string
  name: string
  ingredients: string[]
  instructions: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  preparationTime: number
}

export class RecipeService {
  static getRecipesSuggestions(currentIngredients: any[]): Recipe[] {
    const recipes = this.getAllRecipes()
    const ingredientNames = currentIngredients.map(i => i.name)

    return recipes
      .map(recipe => ({
        recipe,
        matchCount: recipe.ingredients.filter(ing =>
          ingredientNames.some(name => name.includes(ing) || ing.includes(name))
        ).length,
      }))
      .filter(item => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .map(item => item.recipe)
  }

  static getExpiredRecipes(
    expiringIngredients: any[],
    allIngredients: any[]
  ): Recipe[] {
    const expiringNames = expiringIngredients.map(i => i.name)
    const recipes = this.getRecipesSuggestions(allIngredients)

    return recipes.sort((a, b) => {
      const aHasExpiring = a.ingredients.some(ing =>
        expiringNames.some(name => name.includes(ing) || ing.includes(name))
      )
      const bHasExpiring = b.ingredients.some(ing =>
        expiringNames.some(name => name.includes(ing) || ing.includes(name))
      )

      return aHasExpiring === bHasExpiring ? 0 : aHasExpiring ? -1 : 1
    })
  }

  private static getAllRecipes(): Recipe[] {
    return [
      {
        id: '1',
        name: '西红柿炒鸡蛋',
        ingredients: ['番茄', '鸡蛋'],
        instructions: [
          '番茄洗净切块',
          '鸡蛋打入碗中搅拌均匀',
          '热油锅，炒番茄',
          '倒入蛋液，炒匀即可',
        ],
        difficulty: 'easy',
        preparationTime: 15,
      },
      {
        id: '2',
        name: '青菜炒肉',
        ingredients: ['青菜', '肉类'],
        instructions: [
          '肉类切片备用',
          '青菜洗净沥干',
          '热油锅，炒肉至变色',
          '加入青菜，继续炒',
          '调味即可',
        ],
        difficulty: 'easy',
        preparationTime: 20,
      },
      {
        id: '3',
        name: '番茄鸡蛋汤',
        ingredients: ['番茄', '鸡蛋', '豆腐'],
        instructions: [
          '番茄切块',
          '烧开水，加入番茄',
          '打入鸡蛋',
          '加入豆腐块',
          '调味出锅',
        ],
        difficulty: 'easy',
        preparationTime: 20,
      },
      {
        id: '4',
        name: '清炒豆芽',
        ingredients: ['豆芽', '葱'],
        instructions: [
          '豆芽洗净沥干',
          '葱切段',
          '热油快速炒豆芽',
          '加葱段和调味料',
          '翻炒均匀即可',
        ],
        difficulty: 'easy',
        preparationTime: 10,
      },
    ]
  }
}
