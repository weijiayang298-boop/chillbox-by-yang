import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useInventoryStore } from '../store/inventoryStore';
import { RecipeService } from '../services/recipeService';
import { IngredientUtils } from '../utils/helpers';

export const RecipeDiscoveryScreen: React.FC = () => {
  const { ingredients, loadIngredients } = useInventoryStore();
  const [recipes, setRecipes] = useState<any[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [showOnlyExpiring, setShowOnlyExpiring] = useState(false);

  useEffect(() => {
    loadIngredients();
  }, [loadIngredients]);

  useEffect(() => {
    let filtered = ingredients;

    if (showOnlyExpiring) {
      filtered = IngredientUtils.getExpiringIngredients(ingredients);
    }

    if (selectedIngredients.length > 0) {
      const suggestions = RecipeService.getRecipesSuggestions(
        filtered.filter(i => selectedIngredients.includes(i.id))
      );
      setRecipes(suggestions);
    } else if (showOnlyExpiring && filtered.length > 0) {
      const expiringRecipes = RecipeService.getExpiredRecipes(
        filtered,
        ingredients
      );
      setRecipes(expiringRecipes);
    } else {
      setRecipes([]);
    }
  }, [selectedIngredients, showOnlyExpiring, ingredients]);

  const handleToggleIngredient = useCallback((id: string) => {
    setSelectedIngredients(prev =>
      prev.includes(id)
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>发现食谱</Text>
        <Text style={styles.headerSubtitle}>根据现有食材推荐菜肴</Text>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* 清库模式 */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.clearModeBtn}
            onPress={() => setShowOnlyExpiring(!showOnlyExpiring)}
          >
            <View
              style={[
                styles.checkbox,
                showOnlyExpiring && styles.checkboxActive,
              ]}
            >
              {showOnlyExpiring && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </View>
            <Text style={styles.clearModeText}>
              🎯 清库模式 - 优先推荐即将过期食材的菜谱
            </Text>
          </TouchableOpacity>
        </View>

        {/* 食材选择 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>选择食材</Text>
          <View style={styles.ingredientGrid}>
            {ingredients.map(ing => (
              <TouchableOpacity
                key={ing.id}
                style={[
                  styles.ingredientChip,
                  selectedIngredients.includes(ing.id) &&
                    styles.ingredientChipSelected,
                ]}
                onPress={() => handleToggleIngredient(ing.id)}
              >
                <Text
                  style={[
                    styles.ingredientChipText,
                    selectedIngredients.includes(ing.id) &&
                      styles.ingredientChipTextSelected,
                  ]}
                >
                  {ing.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {ingredients.length === 0 && (
            <Text style={styles.emptyText}>
              还没有食材，先去库存添加一些吧
            </Text>
          )}
        </View>

        {/* 推荐菜谱 */}
        {recipes.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>
              推荐菜谱 ({recipes.length})
            </Text>
            {recipes.map((recipe, idx) => (
              <View key={recipe.id} style={styles.recipeCard}>
                <View style={styles.recipeHeader}>
                  <Text style={styles.recipeName}>{recipe.name}</Text>
                  <Text style={styles.recipeDifficulty}>
                    {recipe.difficulty === 'easy'
                      ? '简单'
                      : recipe.difficulty === 'medium'
                      ? '中等'
                      : '困难'}
                  </Text>
                </View>

                <Text style={styles.recipeTime}>
                  ⏱ {recipe.preparationTime} 分钟
                </Text>

                <Text style={styles.recipeLabel}>所需材料:</Text>
                <Text style={styles.recipeContent}>
                  {recipe.ingredients.join('、')}
                </Text>

                <Text style={styles.recipeLabel}>步骤:</Text>
                {recipe.instructions.map((instr, i) => (
                  <Text key={i} style={styles.recipeContent}>
                    {i + 1}. {instr}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {selectedIngredients.length === 0 && !showOnlyExpiring && (
          <View style={styles.emptyRecipes}>
            <Text style={styles.emptyRecipesText}>
              选择食材或启用清库模式来获取推荐
            </Text>
          </View>
        )}

        {recipes.length === 0 &&
          (selectedIngredients.length > 0 || showOnlyExpiring) && (
            <View style={styles.emptyRecipes}>
              <Text style={styles.emptyRecipesText}>
                暂无对应菜谱推荐
              </Text>
            </View>
          )}

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    paddingTop: 12,
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  clearModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxActive: {
    backgroundColor: '#FCD34D',
    borderColor: '#F59E0B',
  },
  checkmark: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  clearModeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    flex: 1,
  },
  ingredientGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  ingredientChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  ingredientChipSelected: {
    backgroundColor: '#DBEAFE',
    borderColor: '#3B82F6',
  },
  ingredientChipText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  ingredientChipTextSelected: {
    color: '#1E40AF',
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 13,
    color: '#9CA3AF',
    textAlign: 'center',
    marginTop: 12,
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  recipeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  recipeName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
  },
  recipeDifficulty: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  recipeTime: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  recipeLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 8,
    marginBottom: 4,
  },
  recipeContent: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 4,
  },
  emptyRecipes: {
    paddingVertical: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyRecipesText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  bottomPadding: {
    height: 20,
  },
});
