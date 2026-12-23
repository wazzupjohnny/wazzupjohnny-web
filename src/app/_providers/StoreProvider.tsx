'use client';

import { useState, type ReactNode } from 'react';
import { Provider } from 'react-redux';

import { createStore } from './store';

interface StoreProviderProps {
  children: ReactNode;
}

export function StoreProvider({ children }: StoreProviderProps) {
  const [store] = useState(createStore);

  return <Provider store={store}>{children}</Provider>;
}
