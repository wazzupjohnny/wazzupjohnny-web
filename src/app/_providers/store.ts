import { combineSlices, configureStore } from '@reduxjs/toolkit';

import { projectFilterSlice } from '@/features/project-catalog';
import { baseApi } from '@/shared/api';

const rootReducer = combineSlices(projectFilterSlice, baseApi);

export const createStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
