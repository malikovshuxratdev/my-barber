import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockClientGetMe, mockDelay } from '~mock';
import { ClientGetMeData } from '~shared';

export const clientGetMeData = createAsyncThunk<ClientGetMeData, void>(
  'client/clientGetMe',
  async (_, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await mockDelay(mockClientGetMe);

      return response as ClientGetMeData;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
