import { useAppSelector } from '../../hooks';

export const getBarberDateData = () =>
  useAppSelector(state => state.barberDate?.emptyDate);

export const useBarberDateLoading = () =>
  useAppSelector(state => state.barberDate?.loading);
