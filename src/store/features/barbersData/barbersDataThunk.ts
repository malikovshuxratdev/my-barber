import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockBarbersResponse, mockDelay } from '~mock';
import { BarbersData, GetBarbersPayload } from '~shared';

export const getBarbers = createAsyncThunk<BarbersData, GetBarbersPayload>(
  'client/barbersData',
  async (_payload, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await mockDelay(mockBarbersResponse);
      return response as BarbersData;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
