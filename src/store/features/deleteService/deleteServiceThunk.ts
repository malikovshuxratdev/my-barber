import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockDelay } from '~mock';

export const deletService = createAsyncThunk<string, string>(
  'barber/deleteService',
  async (id, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await mockDelay(id);
      return response;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
