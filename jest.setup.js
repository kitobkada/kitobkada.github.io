jest.mock('@react-native-async-storage/async-storage', () => require('@react-native-async-storage/async-storage/jest/async-storage-mock'));
jest.mock('expo-haptics', () => ({ impactAsync: jest.fn(() => Promise.resolve()), notificationAsync: jest.fn(() => Promise.resolve()), ImpactFeedbackStyle: { Light: 'light' }, NotificationFeedbackType: { Success: 'success' } }));
jest.mock('expo-localization', () => ({ getLocales: () => [{ languageTag: 'tg-TJ' }] }));
jest.mock('expo-file-system', () => ({ Directory: class { exists = false; create() {} delete() {} }, File: class { exists = false; static downloadFileAsync() { return Promise.resolve(); } }, Paths: { document: '/doc' } }));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaProvider: ({ children }) => children,
  useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }),
}));
jest.mock('expo-screen-capture', () => ({ preventScreenCaptureAsync: jest.fn(() => Promise.resolve()), allowScreenCaptureAsync: jest.fn(() => Promise.resolve()) }));
jest.mock('expo-notifications', () => ({
  getPermissionsAsync: jest.fn(() => Promise.resolve({ granted: true })),
  requestPermissionsAsync: jest.fn(() => Promise.resolve({ granted: true })),
  cancelAllScheduledNotificationsAsync: jest.fn(() => Promise.resolve()),
  scheduleNotificationAsync: jest.fn(() => Promise.resolve('id')),
  setNotificationChannelAsync: jest.fn(() => Promise.resolve(null)),
  setNotificationHandler: jest.fn(),
  AndroidImportance: { DEFAULT: 3 },
}));
jest.mock('expo-store-review', () => ({ isAvailableAsync: jest.fn(() => Promise.resolve(false)), requestReview: jest.fn(() => Promise.resolve()) }));
jest.mock('expo-sharing', () => ({ isAvailableAsync: jest.fn(() => Promise.resolve(false)), shareAsync: jest.fn(() => Promise.resolve()) }));
jest.mock('react-native-view-shot', () => ({ captureRef: jest.fn(() => Promise.resolve('file:///tmp/x.png')) }));
jest.mock('react-native-purchases', () => ({ default: { configure: jest.fn() } }));
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
