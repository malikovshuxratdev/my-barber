import { createAsyncThunk } from '@reduxjs/toolkit';
import { mockDelay } from '~mock';

interface BarberDeviceId {
  device_id: string;
}

export const barberDeviceId = createAsyncThunk(
  'barber/barberDeviceId',
  async (payload: BarberDeviceId, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;

    try {
      const response = await mockDelay({ ok: true, device_id: payload.device_id });
      return response;
    } catch (e: any) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
