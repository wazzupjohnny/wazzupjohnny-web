import { describe, expect, it } from 'vitest';

import {
  filterReset,
  projectFilterSlice,
  queryChanged,
  technologyToggled,
} from './project-filter-slice';

const { reducer, getInitialState } = projectFilterSlice;

describe('projectFilterSlice', () => {
  it('включает и выключает технологию', () => {
    const selected = reducer(getInitialState(), technologyToggled('React'));
    expect(selected.technologies).toEqual(['React']);

    expect(reducer(selected, technologyToggled('React')).technologies).toEqual([]);
  });

  it('сбрасывает все условия', () => {
    const filtered = [queryChanged('блог'), technologyToggled('Astro')].reduce(
      reducer,
      getInitialState(),
    );

    expect(reducer(filtered, filterReset())).toEqual(getInitialState());
  });
});
