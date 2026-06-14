import { useAppSelector } from '../../hooks';

export const useBarberRegister = () =>
  useAppSelector(store => store.barberRegister?.getData);
