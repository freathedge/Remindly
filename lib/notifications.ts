// lib/notifications.ts
import * as Notifications from 'expo-notifications';
import { Reminder } from '../types';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission(): Promise<boolean> {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

/** Identifier-Prefix fuer einen Reminder: "r1-0", "r1-1", ... */
const notifId = (reminderId: string, index: number) => `${reminderId}-${index}`;

/**
 * Plant Notifications fuer einen Reminder.
 * Cancelt zuerst alle bestehenden Notifications fuer diesen Reminder.
 */
export async function scheduleReminder(reminder: Reminder): Promise<void> {
  await cancelReminder(reminder.id);
  if (!reminder.aktiv) return;

  const [stunden, minuten] = (reminder.zeit ?? '08:00').split(':').map(Number);

  if (reminder.haeufigkeit === 'taeglich') {
    await Notifications.scheduleNotificationAsync({
      identifier: notifId(reminder.id, 0),
      content: {
        title: reminder.name,
        body: 'Zeit fuer deine Erinnerung!',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.CALENDAR,
        hour: stunden,
        minute: minuten,
        repeats: true,
      },
    });
  } else if (reminder.haeufigkeit === 'woechentlich') {
    const tage = reminder.wochentage ?? [1];
    for (let i = 0; i < tage.length; i++) {
      await Notifications.scheduleNotificationAsync({
        identifier: notifId(reminder.id, i),
        content: {
          title: reminder.name,
          body: 'Zeit fuer deine Erinnerung!',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          weekday: tage[i] === 6 ? 1 : tage[i] + 2, // 0=Mo->2, 1=Di->3, ..., 5=Sa->7, 6=So->1
          hour: stunden,
          minute: minuten,
        },
      });
    }
  } else if (reminder.haeufigkeit === 'angepasst') {
    const intervall = reminder.intervallStunden ?? 2;
    await Notifications.scheduleNotificationAsync({
      identifier: notifId(reminder.id, 0),
      content: {
        title: reminder.name,
        body: 'Zeit fuer deine Erinnerung!',
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: intervall * 3600,
        repeats: true,
      },
    });
  }
}

/** Cancelt alle geplanten Notifications fuer einen Reminder */
export async function cancelReminder(reminderId: string): Promise<void> {
  const all = await Notifications.getAllScheduledNotificationsAsync();
  const zuCanceln = all.filter((n) => n.identifier.startsWith(`${reminderId}-`));
  await Promise.all(zuCanceln.map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)));
}
