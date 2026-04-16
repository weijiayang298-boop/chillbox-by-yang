import React, { useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Dimensions,
  ScrollView,
} from 'react-native';
import { useInventoryStore, Ingredient } from '../store/inventoryStore';
import { DateUtils, IngredientUtils } from '../utils/helpers';

const { width } = Dimensions.get('window');

interface IngredientItemProps {
  item: Ingredient;
  onConsume: (id: string) => void;
  onDelete: (id: string) => void;
}

const IngredientItem: React.FC<IngredientItemProps> = ({
  item,
  onConsume,
  onDelete,
}) => {
  const status = DateUtils.getStatus(item.expiryDate);
  const statusColor =
    status === 'fresh'
      ? '#10B981'
      : status === 'warning'
      ? '#F59E0B'
      : '#EF4444';

  return (
    <View style={[styles.ingredientItem, { borderLeftColor: statusColor }]}>
      <View style={styles.itemContent}>
        <View style={styles.itemHeader}>
          <Text style={styles.ingredientName}>{item.name}</Text>
          <View
            style={[styles.statusBadge, { backgroundColor: statusColor }]}
          >
            <Text style={styles.statusText}>
              {DateUtils.getRemainingTimeText(item.expiryDate)}
            </Text>
          </View>
        </View>

        <Text style={styles.itemQuantity}>
          数量: {item.quantity}
          {item.unit}
        </Text>
        <Text style={styles.itemDate}>
          保质期至: {DateUtils.formatDate(item.expiryDate)}
        </Text>

        {item.notes && (
          <Text style={styles.itemNotes}>备注: {item.notes}</Text>
        )}
      </View>

      <View style={styles.itemActions}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.consumeBtn]}
          onPress={() =>
            Alert.alert(
              '确认',
              `标记 "${item.name}" 为已消耗？`,
              [
                { text: '取消', onPress: () => {}, style: 'cancel' },
                {
                  text: '确认',
                  onPress: () => onConsume(item.id),
                  style: 'default',
                },
              ]
            )
          }
        >
          <Text style={styles.actionBtnText}>✓</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={() =>
            Alert.alert(
              '确认',
              `删除 "${item.name}"？`,
              [
                { text: '取消', onPress: () => {}, style: 'cancel' },
                {
                  text: '删除',
                  onPress: () => onDelete(item.id),
                  style: 'destructive',
                },
              ]
            )
          }
        >
          <Text style={styles.actionBtnText}>✕</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export const InventoryScreen: React.FC = () => {
  const {
    ingredients,
    loadIngredients,
    consumeIngredient,
    removeIngredient,
  } = useInventoryStore();

  useEffect(() => {
    loadIngredients();
  }, [loadIngredients]);

  const sorted = IngredientUtils.sortByExpiry(ingredients);
  const grouped = IngredientUtils.groupByStatus(sorted);

  const handleConsume = useCallback(
    async (id: string) => {
      await consumeIngredient(id);
    },
    [consumeIngredient]
  );

  const handleDelete = useCallback(
    async (id: string) => {
      await removeIngredient(id);
    },
    [removeIngredient]
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>鲜食库存</Text>
        <Text style={styles.headerSubtitle}>
          总计 {ingredients.length} 种食材
        </Text>
      </View>

      {ingredients.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>还没有食材呢</Text>
          <Text style={styles.emptyStateSubtext}>点击下方 + 按钮添加</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.listContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* 即将过期 */}
          {grouped.warning.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIndicator, { backgroundColor: '#F59E0B' }]} />
                <Text style={styles.sectionTitle}>⚠️ 即将过期</Text>
              </View>
              {grouped.warning.map(item => (
                <IngredientItem
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </View>
          )}

          {/* 已过期 */}
          {grouped.expired.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIndicator, { backgroundColor: '#EF4444' }]} />
                <Text style={styles.sectionTitle}>🗑 已过期</Text>
              </View>
              {grouped.expired.map(item => (
                <IngredientItem
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </View>
          )}

          {/* 新鲜食材 */}
          {grouped.fresh.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <View style={[styles.sectionIndicator, { backgroundColor: '#10B981' }]} />
                <Text style={styles.sectionTitle}>✓ 新鲜食材</Text>
              </View>
              {grouped.fresh.map(item => (
                <IngredientItem
                  key={item.id}
                  item={item}
                  onConsume={handleConsume}
                  onDelete={handleDelete}
                />
              ))}
            </View>
          )}

          <View style={styles.bottomPadding} />
        </ScrollView>
      )}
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
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  sectionIndicator: {
    width: 4,
    height: 18,
    borderRadius: 2,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  ingredientItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  itemContent: {
    flex: 1,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  ingredientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  itemQuantity: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  itemDate: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  itemNotes: {
    fontSize: 12,
    color: '#9CA3AF',
    fontStyle: 'italic',
    marginTop: 4,
  },
  itemActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
    marginLeft: 12,
  },
  actionBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  consumeBtn: {
    backgroundColor: '#D1FAE5',
  },
  deleteBtn: {
    backgroundColor: '#FEE2E2',
  },
  actionBtnText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 8,
  },
  bottomPadding: {
    height: 20,
  },
});
