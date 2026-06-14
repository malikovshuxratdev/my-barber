export const Routes = {
  dashboardScreen: 'dashboardScreen',
  calendarScreen: 'calendarScreen',
  profileScreen: 'profileScreen',
  onboardingScreen: 'onboardingScreen',
  selectRoleScreen: 'selectRoleScreen',
  selectLanguageScreen: 'selectLanguageScreen',
  loginScreen: 'loginScreen',
  signupScreen: 'signupScreen',
  barberCalendarScreen: 'barberCalendarScreen',
  profileEditScreen: 'profileEditScreen',
  bookedScreen: 'bookedScreen',
  bookAppointmentScreen: 'bookAppointmentScreen',
  bookedInfoScreen: 'bookedInfoScreen',
  bookedHistoryScreen: 'bookedHistoryScreen',
  barberSelectService: 'barberSelectService',
  allBarberScreen: 'allBarberScreen',
  singupPasswordScreen: 'singupPasswordScreen',
} as const;

export type RoutesType = (typeof Routes)[keyof typeof Routes];
