import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { notificationService } from '../services/notificationService';

export const SettingsScreen: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [reminderHour, setReminderHour] = useState(18);
  const [reminderMinute, setReminderMinute] = useState(0);

  useEffect(() => {
    checkNotificationPermissions();
  }, []);

  const checkNotificationPermissions = async () => {
    try {
      const { status } = await notificationService.requestPermissions();
      setNotificationsEnabled(status === 'granted');
    } catch (error) {
      console.error('Failed to check notifications:', error);
    }
  };

  const handleToggleNotifications = async (enabled: boolean) => {
    if (enabled) {
      const hasPermission = await notificationService.requestPermissions();
      if (hasPermission) {
        setNotificationsEnabled(true);
        // Schedule daily notification
        const message = '你有食材可能过期了，快检查一下库存吧！';
        await notificationService.scheduleDailyNotification(
          reminderHour,
          reminderMinute,
          message
        );
        Alert.alert(
          '成功',
          `已启用每日 ${reminderHour}:${String(reminderMinute).padStart(2, '0')} 的提醒`
        );
      } else {
        Alert.alert(
          '权限失败',
          '请在系统设置中允许应用发送通知'
        );
      }
    } else {
      setNotificationsEnabled(false);
      await notificationService.cancelAllNotifications();
      Alert.alert('成功', '已关闭提醒');
    }
  };

  const handleHourChange = (delta: number) => {
    const newHour = (reminderHour + delta + 24) % 24;
    setReminderHour(newHour);

    if (notificationsEnabled) {
      notificationService.scheduleDailyNotification(
        newHour,
        reminderMinute,
        '你有食材可能过期了，快检查一下库存吧！'
      );
    }
  };

  const handleMinuteChange = (delta: number) => {
    const newMinute = (reminderMinute + delta + 60) % 60;
    setReminderMinute(newMinute);

    if (notificationsEnabled) {
      notificationService.scheduleDailyNotification(
        reminderHour,
        newMinute,
        '你有食材可能过期了，快检查一下库存吧！'
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>设置</Text>
        <Text style={styles.headerSubtitle}>自定义应用体验</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 通知设置 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔔 每日提醒</Text>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>启用提醒通知</Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ false: '#CCCCCC', true: '#81C784' }}
                thumbColor={notificationsEnabled ? '#4CAF50' : '#FFFFFF'}
              />
            </View>

            {notificationsEnabled && (
              <View style={styles.timePickerContainer}>
                <Text style={styles.timePickerLabel}>提醒时间</Text>

                <View style={styles.timePicker}>
                  <View style={styles.timeColumn}>
                    <TouchableOpacity
                      style={styles.timeBtn}
                      onPress={() => handleHourChange(1)}
                    >
                      <Text style={styles.timeBtnText}>▲</Text>
                    </TouchableOpacity>

                    <Text style={styles.timeValue}>
                      {String(reminderHour).padStart(2, '0')}
                    </Text>

                    <TouchableOpacity
                      style={styles.timeBtn}
                      onPress={() => handleHourChange(-1)}
                    >
                      <Text style={styles.timeBtnText}>▼</Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.timeSeparator}>:</Text>

                  <View style={styles.timeColumn}>
                    <TouchableOpacity
                      style={styles.timeBtn}
                      onPress={() => handleMinuteChange(15)}
                    >
                      <Text style={styles.timeBtnText}>▲</Text>
                    </TouchableOpacity>

                    <Text style={styles.timeValue}>
                      {String(reminderMinute).padStart(2, '0')}
                    </Text>

                    <TouchableOpacity
                      style={styles.timeBtn}
                      onPress={() => handleMinuteChange(-15)}
                    >
                      <Text style={styles.timeBtnText}>▼</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <Text style={styles.timeHint}>
                  每天 {String(reminderHour).padStart(2, '0')}:
                  {String(reminderMinute).padStart(2, '0')} 发送提醒
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* 关于 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ℹ️ 关于应用</Text>
          </View>

          <View style={styles.settingCard}>
            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>应用名称</Text>
              <Text style={styles.aboutValue}>鲜食记 (FreshKeep)</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>版本</Text>
              <Text style={styles.aboutValue}>0.1.0</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.aboutItem}>
              <Text style={styles.aboutLabel}>功能</Text>
              <Text style={styles.aboutValue}>
                极简食材录入、库存管理、每日提醒、食谱推荐
              </Text>
            </View>
          </View>
        </View>

        {/* 开发者建议 */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>💡 开发者建议</Text>
          </View>

          <View style={styles.settingCard}>
            <Text style={styles.devNote}>
              • 尽量将食材名称保持简洁，便于后续搜索和推荐{'\n'}
              • 定期检查库存，及时移除过期食材{'\n'}
              • 利用"清库模式"快速消耗即将过期的食材{'\n'}
              • 根据实际情况调整提醒时间
            </Text>
          </View>
        </View>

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
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F2937',
  },
  timePickerContainer: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  timePickerLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  timePicker: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  timeColumn: {
    alignItems: 'center',
    width: 50,
  },
  timeBtn: {
    width: 48,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#F3F4F6',
  },
  timeBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B7280',
  },
  timeValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    marginVertical: 8,
  },
  timeSeparator: {
    fontSize: 28,
    fontWeight: '700',
    color: '#D1D5DB',
    marginHorizontal: 8,
  },
  timeHint: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  aboutItem: {
    paddingVertical: 8,
  },
  aboutLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 4,
  },
  aboutValue: {
    fontSize: 14,
    color: '#1F2937',
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 8,
  },
  devNote: {
    fontSize: 13,
    color: '#374151',
    lineHeight: 18,
  },
  bottomPadding: {
    height: 20,
  },
});
