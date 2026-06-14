import { createSlice } from '@reduxjs/toolkit';
import { BarberOrders } from '~shared';
import { getBarberOrders } from './barberOrdersThunk';

interface BarberOrderState {
  barberOrdersData: BarberOrders[];
  loading: boolean;
  error: string | null;
}

const initialState: BarberOrderState = {
  barberOrdersData: [],
  loading: false,
  error: null,
};

const barberOrderSlice = createSlice({
  name: 'barberOrders',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getBarberOrders.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getBarberOrders.fulfilled, (state, action) => {
        state.barberOrdersData = action.payload.data;
        state.loading = false;
      })
      .addCase(getBarberOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { reducer: barberOrderSliceReducer } = barberOrderSlice;
