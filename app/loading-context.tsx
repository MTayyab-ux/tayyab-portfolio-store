'use client';

import { createContext, useContext } from 'react';

export const InitialLoadingContext = createContext(true);

export function useInitialLoading() {
  return useContext(InitialLoadingContext);
}
