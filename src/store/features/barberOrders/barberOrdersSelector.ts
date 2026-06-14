import { useAppSelector } from '../../hooks';

export const getBarberOrderData = () =>
  useAppSelector(state => state.barberOrders?.barberOrdersData);
