import { Platform, PermissionsAndroid } from 'react-native';
import notifee, { AndroidImportance, TriggerType } from '@notifee/react-native';

export const CHANNEL_ID = 'elwassit_default';

export async function requestNotificationPermission() {
  try {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
    }
    const settings = await notifee.requestPermission();
    return settings.authorizationStatus;
  } catch (e) {
    console.warn('requestNotificationPermission error:', e);
  }
}

export async function createNotificationChannel() {
  try {
    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'إشعارات الوسيط',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });
  } catch (e) {
    console.warn('createNotificationChannel error:', e);
  }
}

export async function showLocalNotification({ title, body, data = {} }) {
  try {
    await notifee.displayNotification({
      title,
      body,
      data,
      android: {
        channelId: CHANNEL_ID,
        smallIcon: 'ic_notification',
        pressAction: { id: 'default' },
      },
    });
  } catch (e) {
    console.warn('showLocalNotification error:', e);
  }
}

export async function scheduleReminder({ title, body, delaySeconds = 86400, data = {} }) {
  try {
    const date = new Date(Date.now() + delaySeconds * 1000);
    await notifee.createTriggerNotification(
      {
        title,
        body,
        data,
        android: {
          channelId: CHANNEL_ID,
          smallIcon: 'ic_notification',
          pressAction: { id: 'default' },
        },
      },
      {
        type: TriggerType.TIMESTAMP,
        timestamp: date.getTime(),
      },
    );
    return date;
  } catch (e) {
    console.warn('scheduleReminder error:', e);
    return null;
  }
}

export async function listScheduled() {
  return notifee.getTriggerNotificationIds();
}

export async function cancelAllScheduled() {
  const ids = await listScheduled();
  for (const id of ids) await notifee.cancelTriggerNotification(id);
}
