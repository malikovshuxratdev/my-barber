import { useAppSelector } from '../../hooks';

export const useClientRegister = () =>
  useAppSelector(store => store.clientRegister?.getData);
