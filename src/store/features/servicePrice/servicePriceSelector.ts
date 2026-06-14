import { useAppSelector } from '../../hooks';

export const useServicePrice = () =>
  useAppSelector(store => store.servisePrice?.selectedServices);
