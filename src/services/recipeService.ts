import { Ingredient } from '../store/inventoryStore';

export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  preparationTime: number; // minutes
}

// Sample recipe database
const RECIPES: Recipe[] = [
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
];

export class RecipeService {
  /**
   * 根据现有食材推荐菜谱
   * @param currentIngredients 当前库存食材
   * @returns 推荐的菜谱列表
   */
  static getRecipesSuggestions(currentIngredients: Ingredient[]): Recipe[] {
    const ingredientNames = currentIngredients.map(i => i.name);

    return RECIPES
      .map(recipe => ({
        recipe,
        matchCount: recipe.ingredients.filter(ing =>
          ingredientNames.some(name => name.includes(ing) || ing.includes(name))
        ).length,
      }))
      .filter(item => item.matchCount > 0)
      .sort((a, b) => b.matchCount - a.matchCount)
      .map(item => item.recipe);
  }

  /**
   * 获取能用尽快过期食材的菜谱
   * @param expiringIngredients 即将过期的食材
   * @param allIngredients 所有食材
   * @returns 推荐菜谱
   */
  static getExpiredRecipes(
    expiringIngredients: Ingredient[],
    allIngredients: Ingredient[]
  ): Recipe[] {
    // 优先推荐包含过期食材的菜谱
    const expiringNames = expiringIngredients.map(i => i.name);
    const recipes = this.getRecipesSuggestions(allIngredients);

    return recipes.sort((a, b) => {
      const aHasExpiring = a.ingredients.some(ing =>
        expiringNames.some(name => name.includes(ing) || ing.includes(name))
      );
      const bHasExpiring = b.ingredients.some(ing =>
        expiringNames.some(name => name.includes(ing) || ing.includes(name))
      );

      return aHasExpiring === bHasExpiring ? 0 : aHasExpiring ? -1 : 1;
    });
  }

  /**
   * 根据关键词搜索菜谱
   * @param keyword 搜索关键词
   * @returns 搜索结果
   */
  static searchRecipes(keyword: string): Recipe[] {
    const lowerKeyword = keyword.toLowerCase();
    return RECIPES.filter(
      recipe =>
        recipe.name.toLowerCase().includes(lowerKeyword) ||
        recipe.ingredients.some(ing => ing.toLowerCase().includes(lowerKeyword))
    );
  }
}
