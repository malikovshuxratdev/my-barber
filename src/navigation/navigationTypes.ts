import { UserTypesEnum } from '~enums';
import { Routes } from './navigationRoutes';

export type PublicStackParamsList = {
  [Routes.onboardingScreen]: undefined;
  // [Routes.selectLanguageScreen]: undefined;
  [Routes.selectRoleScreen]: undefined;
  [Routes.loginScreen]: undefined;
  [Routes.singupPasswordScreen]: undefined;
  [Routes.signupScreen]: undefined;
};

export type BarberStackParamsList = {
  [Routes.barberCalendarScreen]: undefined;
  [Routes.profileScreen]: { userType: UserTypesEnum };
  [Routes.profileEditScreen]: undefined;
  [Routes.bookedInfoScreen]: undefined;
  [Routes.barberSelectService]: undefined;
};

export type ClientStackParamsList = {
  [Routes.dashboardScreen]: undefined;
  [Routes.profileScreen]: { userType: UserTypesEnum };
  [Routes.bookedScreen]: { barberId: string };
  [Routes.bookAppointmentScreen]: undefined;
  [Routes.profileEditScreen]: undefined;
  [Routes.bookedHistoryScreen]: undefined;
  [Routes.allBarberScreen]: undefined;
};
