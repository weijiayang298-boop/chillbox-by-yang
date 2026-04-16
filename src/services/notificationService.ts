import * as Notifications from 'expo-notifications';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export interface NotificationService {
  requestPermissions: () => Promise<boolean>;
  scheduleDailyNotification: (hour: number, minute: number, message: string) => Promise<void>;
  cancelAllNotifications: () => Promise<void>;
}

export const notificationService: NotificationService = {
  requestPermissions: async () => {
    try {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      return finalStatus === 'granted';
    } catch (error) {
      console.error('Failed to request notification permissions:', error);
      return false;
    }
  },

  scheduleDailyNotification: async (hour: number, minute: number, message: string) => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();

      const now = new Date();
      const trigger = new Date();
      trigger.setHours(hour, minute, 0);

      // If time has passed today, schedule for tomorrow
      if (trigger <= now) {
        trigger.setDate(trigger.getDate() + 1);
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: '鲜食记提醒',
          body: message,
          sound: true,
          badge: 1,
        },
        trigger: {
          type: 'daily',
          hour,
          minute,
        } as any,
      });
    } catch (error) {
      console.error('Failed to schedule notification:', error);
    }
  },

  cancelAllNotifications: async () => {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  },
};
