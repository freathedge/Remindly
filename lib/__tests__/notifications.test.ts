jest.mock('expo-notifications', () => ({
  scheduleNotificationAsync: jest.fn().mockResolvedValue('notif-id'),
  cancelScheduledNotificationAsync: jest.fn().mockResolvedValue(undefined),
  getAllScheduledNotificationsAsync: jest.fn().mockResolvedValue([]),
  requestPermissionsAsync: jest.fn().mockResolvedValue({ status: 'granted' }),
  setNotificationHandler: jest.fn(),
  SchedulableTriggerInputTypes: {
    CALENDAR: 'calendar',
    WEEKLY: 'weekly',
    TIME_INTERVAL: 'timeInterval',
  },
}));

import * as Notifications from 'expo-notifications';
import { scheduleReminder, cancelReminder, requestNotificationPermission } from '../notifications';
import { Reminder } from '../../types';

const baseReminder: Reminder = {
  id: 'r1',
  name: 'Medikamente',
  kategorie: 'medizin',
  haeufigkeit: 'taeglich',
  zeit: '08:00',
  aktiv: true,
  erstelltAm: new Date().toISOString(),
};

describe('scheduleReminder', () => {
  beforeEach(() => jest.clearAllMocks());

  it('plant eine taegliche Notification', async () => {
    await scheduleReminder(baseReminder);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);
    const call = (Notifications.scheduleNotificationAsync as jest.Mock).mock.calls[0][0];
    expect(call.trigger.repeats).toBe(true);
    expect(call.trigger.hour).toBe(8);
    expect(call.trigger.minute).toBe(0);
  });

  it('plant eine angepasste Notification (Intervall)', async () => {
    const reminder: Reminder = { ...baseReminder, haeufigkeit: 'angepasst', intervallStunden: 2, zeit: undefined };
    await scheduleReminder(reminder);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);
    const call = (Notifications.scheduleNotificationAsync as jest.Mock).mock.calls[0][0];
    expect(call.trigger.seconds).toBe(7200);
    expect(call.trigger.repeats).toBe(true);
  });

  it('plant woechentliche Notifications fuer jeden Wochentag', async () => {
    const reminder: Reminder = { ...baseReminder, haeufigkeit: 'woechentlich', wochentage: [1, 2], zeit: '09:00' };
    await scheduleReminder(reminder);
    expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(2);
  });
});

describe('cancelReminder', () => {
  it('cancelt alle Notifications fuer diesen Reminder', async () => {
    (Notifications.getAllScheduledNotificationsAsync as jest.Mock).mockResolvedValue([
      { identifier: 'r1-0', content: {}, trigger: {} },
      { identifier: 'r1-1', content: {}, trigger: {} },
      { identifier: 'r2-0', content: {}, trigger: {} },
    ]);
    await cancelReminder('r1');
    expect(Notifications.cancelScheduledNotificationAsync).toHaveBeenCalledTimes(2);
    expect(Notifications.cancelScheduledNotificationAsync).toHaveBeenCalledWith('r1-0');
    expect(Notifications.cancelScheduledNotificationAsync).toHaveBeenCalledWith('r1-1');
  });
});
