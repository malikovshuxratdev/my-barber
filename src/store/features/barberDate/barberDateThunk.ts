import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockBarberEmptyDate, mockDelay } from '~mock';
import { BarbersEmptyDate, GetBarberDatePayload } from '~shared';

export const getBarberDate = createAsyncThunk<
  BarbersEmptyDate,
  GetBarberDatePayload
>('client/barberEmptyData', async (_payload, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockBarberEmptyDate);
    return response as BarbersEmptyDate;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});
