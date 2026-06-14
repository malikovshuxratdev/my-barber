import { ComponentType } from 'react';
import {
  CalendarScreen,
  DashboardScreen,
  LoginScreen,
  OnboardingScreen,
  ProfileScreen,
  // SelectLanguageScreen,
  SelectRoleScreen,
  ProfileEditScreen,
  BookedScreen,
  BookAppointmentScreen,
  BookedInfoScreen,
  BookedHistoryScreen,
  BarberSelectService,
  AllBarberScreen,
  SignupScreen,
} from '~screens';
import { Routes } from './navigationRoutes';
import {
  BarberStackParamsList,
  ClientStackParamsList,
  PublicStackParamsList,
} from './navigationTypes';
import { SignupPasswordScreen } from '~screens/SignupPasswordScreen';

export interface NavigationRoute<Stack> {
  component: ComponentType;
  name: keyof Stack;
}

// Public Stack
export const PublicNavigationRoutes: NavigationRoute<PublicStackParamsList>[] =
  [
    // { component: SelectLanguageScreen, name: Routes.selectLanguageScreen },
    { component: OnboardingScreen, name: Routes.onboardingScreen },
    { component: SelectRoleScreen, name: Routes.selectRoleScreen },
    { component: LoginScreen, name: Routes.loginScreen },
    { component: SignupScreen, name: Routes.signupScreen },
    { component: SignupPasswordScreen, name: Routes.singupPasswordScreen },
  ];

// Barber Stack
export const BarberNavigationRoutes: NavigationRoute<BarberStackParamsList>[] =
  [
    { component: CalendarScreen, name: Routes.barberCalendarScreen },
    { component: ProfileScreen, name: Routes.profileScreen },
    { component: ProfileEditScreen, name: Routes.profileEditScreen },
    { component: BookedInfoScreen, name: Routes.bookedInfoScreen },
    { component: BarberSelectService, name: Routes.barberSelectService },
  ];

// Client Stack
export const ClientNavigationRoutes: NavigationRoute<ClientStackParamsList>[] =
  [
    { component: DashboardScreen, name: Routes.dashboardScreen },
    { component: BookedScreen, name: Routes.bookedScreen },
    { component: ProfileScreen, name: Routes.profileScreen },
    { component: ProfileEditScreen, name: Routes.profileEditScreen },
    { component: BookAppointmentScreen, name: Routes.bookAppointmentScreen },
    { component: BookedHistoryScreen, name: Routes.bookedHistoryScreen },
    { component: AllBarberScreen, name: Routes.allBarberScreen },
  ];
