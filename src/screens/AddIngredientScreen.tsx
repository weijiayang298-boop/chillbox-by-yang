import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  Modal,
  FlatList,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useInventoryStore, Ingredient } from '../store/inventoryStore';
import { DateUtils } from '../utils/helpers';

type Category = 'vegetable' | 'fruit' | 'protein' | 'dairy' | 'grain' | 'other';

const CATEGORIES: { label: string; value: Category; emoji: string }[] = [
  { label: '蔬菜', value: 'vegetable', emoji: '🥬' },
  { label: '水果', value: 'fruit', emoji: '🍎' },
  { label: '蛋白质', value: 'protein', emoji: '🍗' },
  { label: '乳制品', value: 'dairy', emoji: '🥛' },
  { label: '谷物', value: 'grain', emoji: '🌾' },
  { label: '其他', value: 'other', emoji: '📦' },
];

const UNITS = ['克', '个', '盒', '包', '斤', '升', 'ml', '根'];

export const AddIngredientScreen: React.FC<{ navigation?: any }> = () => {
  const { addIngredient } = useInventoryStore();

  const [ingredientName, setIngredientName] = useState('');
  const [category, setCategory] = useState<Category>('vegetable');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('个');
  const [expiryDate, setExpiryDate] = useState(
    DateUtils.getDefaultExpiryDate('vegetable')
  );
  const [notes, setNotes] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryPicker, setShowCategoryPicker] = useState(false);
  const [showUnitPicker, setShowUnitPicker] = useState(false);

  useEffect(() => {
    // 更新默认保质期
    setExpiryDate(DateUtils.getDefaultExpiryDate(category));
  }, [category]);

  const handleDateChange = (event: any, selectedDate?: Date) => {
    if (selectedDate) {
      setExpiryDate(selectedDate.toISOString().split('T')[0]);
    }
    setShowDatePicker(false);
  };

  const handleAddIngredient = async () => {
    if (!ingredientName.trim()) {
      Alert.alert('错误', '请输入食材名称');
      return;
    }

    if (!quantity || parseFloat(quantity) <= 0) {
      Alert.alert('错误', '请输入有效的数量');
      return;
    }

    try {
      const newIngredient: Omit<Ingredient, 'id'> = {
        name: ingredientName.trim(),
        category,
        quantity: parseFloat(quantity),
        unit,
        expiryDate,
        purchaseDate: new Date().toISOString().split('T')[0],
        notes: notes.trim() || undefined,
      };

      await addIngredient(newIngredient);

      Alert.alert('成功', `已添加 "${ingredientName}" 到库存`);

      // 重置表单
      setIngredientName('');
      setCategory('vegetable');
      setQuantity('1');
      setUnit('个');
      setNotes('');
      setExpiryDate(DateUtils.getDefaultExpiryDate('vegetable'));
    } catch (error) {
      Alert.alert('错误', '添加食材失败，请重试');
      console.error('Failed to add ingredient:', error);
    }
  };

  const selectedCategoryEmoji =
    CATEGORIES.find(c => c.value === category)?.emoji || '📦';

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>添加食材</Text>
        <Text style={styles.headerSubtitle}>
          快速录入 • 完全免费 • 极少需要的步骤
        </Text>
      </View>

      <ScrollView
        style={styles.form}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* 食材名称 */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>食材名称 *</Text>
          <TextInput
            style={styles.input}
            placeholder="例如：番茄、鸡蛋、牛奶..."
            placeholderTextColor="#D1D5DB"
            value={ingredientName}
            onChangeText={setIngredientName}
            maxLength={50}
          />
        </View>

        {/* 食品分类 */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>分类 *</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => setShowCategoryPicker(true)}
          >
            <Text style={styles.selectButtonEmoji}>{selectedCategoryEmoji}</Text>
            <Text style={styles.selectButtonText}>
              {CATEGORIES.find(c => c.value === category)?.label}
            </Text>
            <Text style={styles.selectButtonArrow}>›</Text>
          </TouchableOpacity>

          <Modal
            visible={showCategoryPicker}
            transparent
            animationType="fade"
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>选择分类</Text>
                  <TouchableOpacity
                    onPress={() => setShowCategoryPicker(false)}
                  >
                    <Text style={styles.modalCloseBtn}>✕</Text>
                  </TouchableOpacity>
                </View>

                <FlatList
                  data={CATEGORIES}
                  keyExtractor={item => item.value}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.modalOption,
                        category === item.value && styles.modalOptionSelected,
                      ]}
                      onPress={() => {
                        setCategory(item.value);
                        setShowCategoryPicker(false);
                      }}
                    >
                      <Text style={styles.modalOptionEmoji}>{item.emoji}</Text>
                      <Text
                        style={[
                          styles.modalOptionText,
                          category === item.value &&
                            styles.modalOptionTextSelected,
                        ]}
                      >
                        {item.label}
                      </Text>
                      {category === item.value && (
                        <Text style={styles.checkmark}>✓</Text>
                      )}
                    </TouchableOpacity>
                  )}
                />
              </View>
            </View>
          </Modal>
        </View>

        {/* 数量 */}
        <View style={styles.formGroupRow}>
          <View style={[styles.formGroup, { flex: 2 }]}>
            <Text style={styles.label}>数量 *</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#D1D5DB"
              keyboardType="decimal-pad"
              value={quantity}
              onChangeText={setQuantity}
            />
          </View>

          <View style={[styles.formGroup, { flex: 1, marginLeft: 12 }]}>
            <Text style={styles.label}>单位 *</Text>
            <TouchableOpacity
              style={styles.selectButton}
              onPress={() => setShowUnitPicker(true)}
            >
              <Text style={styles.selectButtonText}>{unit}</Text>
              <Text style={styles.selectButtonArrow}>›</Text>
            </TouchableOpacity>

            <Modal
              visible={showUnitPicker}
              transparent
              animationType="fade"
            >
              <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>选择单位</Text>
                    <TouchableOpacity
                      onPress={() => setShowUnitPicker(false)}
                    >
                      <Text style={styles.modalCloseBtn}>✕</Text>
                    </TouchableOpacity>
                  </View>

                  <FlatList
                    data={UNITS}
                    keyExtractor={item => item}
                    renderItem={({ item }) => (
                      <TouchableOpacity
                        style={[
                          styles.modalOption,
                          unit === item && styles.modalOptionSelected,
                        ]}
                        onPress={() => {
                          setUnit(item);
                          setShowUnitPicker(false);
                        }}
                      >
                        <Text
                          style={[
                            styles.modalOptionText,
                            unit === item &&
                              styles.modalOptionTextSelected,
                          ]}
                        >
                          {item}
                        </Text>
                        {unit === item && (
                          <Text style={styles.checkmark}>✓</Text>
                        )}
                      </TouchableOpacity>
                    )}
                  />
                </View>
              </View>
            </Modal>
          </View>
        </View>

        {/* 保质期 */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>保质期</Text>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={() => setShowDatePicker(true)}
          >
            <Text style={styles.selectButtonText}>
              {DateUtils.formatDate(expiryDate)} ({DateUtils.getRemainingTimeText(expiryDate)})
            </Text>
            <Text style={styles.selectButtonArrow}>›</Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={new Date(expiryDate)}
              mode="date"
              display="spinner"
              onChange={handleDateChange}
              minimumDate={new Date()}
            />
          )}
        </View>

        {/* 备注 */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>备注（可选）</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="例如：放在冷冻室、需要解冻..."
            placeholderTextColor="#D1D5DB"
            value={notes}
            onChangeText={setNotes}
            multiline
            maxLength={100}
          />
        </View>

        {/* 提交按钮 */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleAddIngredient}
        >
          <Text style={styles.submitButtonText}>✓ 添加到库存</Text>
        </TouchableOpacity>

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
  form: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  formGroupRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1F2937',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  selectButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectButtonEmoji: {
    fontSize: 18,
    marginRight: 8,
  },
  selectButtonText: {
    fontSize: 14,
    color: '#1F2937',
    fontWeight: '500',
    flex: 1,
  },
  selectButtonArrow: {
    fontSize: 16,
    color: '#D1D5DB',
    fontWeight: '300',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  modalCloseBtn: {
    fontSize: 24,
    color: '#D1D5DB',
  },
  modalOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalOptionSelected: {
    backgroundColor: '#EFF6FF',
  },
  modalOptionEmoji: {
    fontSize: 18,
    marginRight: 12,
  },
  modalOptionText: {
    fontSize: 15,
    color: '#1F2937',
    fontWeight: '500',
    flex: 1,
  },
  modalOptionTextSelected: {
    color: '#3B82F6',
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 18,
    color: '#3B82F6',
    fontWeight: '700',
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#3B82F6',
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  bottomPadding: {
    height: 20,
  },
});
