'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';

export type ActiveView = 'beranda' | 'katalog' | 'faq';

type ActiveViewContextValue = {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
};

const ActiveViewContext = createContext<ActiveViewContextValue | null>(null);

export function ActiveViewProvider({ children }: { children: ReactNode }) {
  const [activeView, setActiveView] = useState<ActiveView>('beranda');

  return (
    <ActiveViewContext.Provider value={{ activeView, setActiveView }}>
      {children}
    </ActiveViewContext.Provider>
  );
}

export function useActiveView() {
  const context = useContext(ActiveViewContext);

  if (!context) {
    throw new Error('useActiveView harus dipakai di dalam ActiveViewProvider');
  }

  return context;
}
