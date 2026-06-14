import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockClientUpdateResponse, mockDelay } from '~mock';
import { ClientUpdateData, ClientUpdateDataResponse } from '~shared';
import { AppThunkConfig } from '~store/types';

export const clientUpdate = createAsyncThunk<
  ClientUpdateDataResponse,
  ClientUpdateData,
  AppThunkConfig
>('client/clientUpdate', async ({ first_name, last_name, phone }, thunkAPI) => {
  const { rejectWithValue } = thunkAPI;

  try {
    const response = await mockDelay<ClientUpdateDataResponse>({
      data: {
        ...mockClientUpdateResponse.data,
        first_name,
        last_name,
        phone,
      },
    });

    return response;
  } catch (e: any) {
    return rejectWithValue(e.response?.data || e.message);
  }
});
