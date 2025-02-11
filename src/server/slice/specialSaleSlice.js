// store/specialSaleSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import { saveToStorage, getFromStorage } from 'src/utils/cache-storage';

import { get, post } from '../http';

// Thunk to fetch specialSales
export const fetchSpecialSales = createAsyncThunk(
  'specialSale/fetchSpecialSales',
  async ({ page, search, limit, state }, { rejectWithValue }) => {
    try {
      const response = await post(
        `/special-sale/user/current/all?page=${page}&search=${search}&limit=${limit}`,
        state
      );
      if (response.status === 2000) {
        return response.data;
      }
      return rejectWithValue(response.message || 'Something went wrong');
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Network Error');
    }
  }
);
export const fetchBrandSingleView = createAsyncThunk(
  'brand/fetchBrandSingleView',
  async ({ name }, { rejectWithValue }) => {
    try {
      const cachedData = getFromStorage(name);

      if (cachedData?.timestamp) {
        return cachedData;
      }
      const response = await get(`/brand/user/single/${name}`);
      if (response.status === 2000) {
        saveToStorage(name, response.data);
        return response.data;
      }
      return rejectWithValue(response.message || 'Something went wrong');
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Network Error');
    }
  }
);
export const fetchBrandsByHierarchy = createAsyncThunk(
  'brand/fetchBrandsByHierarchy',
  async ({ page, search, limit, state }, { rejectWithValue }) => {
    try {
      const response = await post(
        `/brand/user/hierarchy/all?page=${page}&search=${search}&limit=${limit}`,
        state
      );
      if (response.status === 2000) {
        return response.data;
      }
      return rejectWithValue(response.message || 'Something went wrong');
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Network Error');
    }
  }
);
const specialSaleSlice = createSlice({
  name: 'specialSale',
  initialState: {
    loading: false,
    error: null,
    specialSales: [],
    brandSingleView: {},
    brandsByHierarchy: [],
  },
  reducers: {
    clearSpecialSaleState: (state) => {
      state.specialSales = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpecialSales.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSpecialSales.fulfilled, (state, action) => {
        state.loading = false;
        state.specialSales = action.payload;
        state.error = null;
      })
      .addCase(fetchSpecialSales.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(fetchBrandSingleView.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBrandSingleView.fulfilled, (state, action) => {
        state.loading = false;
        state.brandSingleView = action.payload;
        state.error = null;
      })
      .addCase(fetchBrandSingleView.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
    builder
      .addCase(fetchBrandsByHierarchy.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchBrandsByHierarchy.fulfilled, (state, action) => {
        state.loading = false;
        state.brandsByHierarchy = action.payload;
        state.error = null;
      })
      .addCase(fetchBrandsByHierarchy.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearSpecialSaleState } = specialSaleSlice.actions;

export default specialSaleSlice.reducer;
