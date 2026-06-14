import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { BarberGetMe, Service, Services } from '~shared';
import { barberGetMeData } from './barberGetMeThunk';
import { unionBy } from 'lodash';

interface BarbersState {
  barberGetMeData: BarberGetMe;
  loading: boolean;
  error: string | null;
}

const initialState: BarbersState = {
  barberGetMeData: {} as BarberGetMe,
  loading: false,
  error: null,
};

const barberGetMeSlice = createSlice({
  name: 'barberGetMe',
  initialState,
  reducers: {
    serviceAddData: (state, action: PayloadAction<Service[]>) => {
      if (!state.barberGetMeData) {
        state.barberGetMeData = {} as BarberGetMe;
      }
      if (!state.barberGetMeData.services) {
        state.barberGetMeData.services = [];
      }
      state.barberGetMeData.services = unionBy(
        state.barberGetMeData.services,
        action.payload,
        'name',
      );
    },
  },
  extraReducers: builder => {
    builder
      .addCase(barberGetMeData.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(barberGetMeData.fulfilled, (state, action) => {
        state.barberGetMeData = action.payload.data;
        state.loading = false;
      })
      .addCase(barberGetMeData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { serviceAddData } = barberGetMeSlice.actions;
export const { reducer: barberGetMeSliceReducer } = barberGetMeSlice;
