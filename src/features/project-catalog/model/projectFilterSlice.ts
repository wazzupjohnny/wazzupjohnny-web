import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ProjectFilter } from '@/entities/project';

const initialState: ProjectFilter = { query: '', technologies: [] };

export const projectFilterSlice = createSlice({
  name: 'projectFilter',
  initialState,
  reducers: {
    queryChanged: (state, action: PayloadAction<string>) => {
      state.query = action.payload;
    },
    technologyToggled: (state, action: PayloadAction<string>) => {
      const technology = action.payload;

      state.technologies = state.technologies.includes(technology)
        ? state.technologies.filter((selected) => selected !== technology)
        : [...state.technologies, technology];
    },
    filterReset: () => initialState,
  },
  selectors: {
    selectProjectFilter: (state) => state,
  },
});

export const { queryChanged, technologyToggled, filterReset } =
  projectFilterSlice.actions;
export const { selectProjectFilter } = projectFilterSlice.selectors;
