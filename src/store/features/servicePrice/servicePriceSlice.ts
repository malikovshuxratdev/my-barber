import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Service {
  id: number;
  name: string;
  price: number;
}

interface ServicesState {
  selectedServices: number[];
}

const initialState: ServicesState = {
  selectedServices: [],
};

const getServicePriceSlice = createSlice({
  name: 'sevicePrice',
  initialState,
  reducers: {
    setSelectedServicePrice: (state, action: PayloadAction<number[]>) => {
      state.selectedServices = action.payload;
    },
    clearSelectedServicePrice: state => {
      state.selectedServices = [];
    },
  },
});

export const { setSelectedServicePrice, clearSelectedServicePrice } =
  getServicePriceSlice.actions;
export const { reducer: servicePriceSliceReducer } = getServicePriceSlice;
