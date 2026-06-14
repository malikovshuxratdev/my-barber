import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockBarberOrders, mockDelay } from '~mock';
import { BarberOrdersDate } from '~shared';

interface GetBarberOrderPayload {
  date: string;
}

export const getBarberOrders = createAsyncThunk<
  BarberOrdersDate,
  GetBarberOrderPayload
>('barber/barberOrders', async (_payload, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockBarberOrders);
    return response as BarberOrdersDate;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});
