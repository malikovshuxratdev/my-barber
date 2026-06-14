import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockClientOrderResponse, mockDelay } from '~mock';
import { ClientOrderData, ClientOrderResponse } from '~shared';

export const clientOrder = createAsyncThunk<
  ClientOrderResponse,
  ClientOrderData
>('client/clientOrder', async (_payload, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay(mockClientOrderResponse);

    return response as ClientOrderResponse;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});
