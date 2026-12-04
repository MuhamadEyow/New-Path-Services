import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultSettings } from '@/data/content';
import { getDatabase, loadBrowserDatabase, seed, subscribe, type MockDatabase } from './mock';
const StoreContext = createContext<MockDatabase>(seed());
export function DemoProvider({ children }: { children: ReactNode }) { const [db, setDb] = useState<MockDatabase>(() => seed()); useEffect(() => { loadBrowserDatabase(); setDb({ ...getDatabase() }); return subscribe(() => setDb({ ...getDatabase() })); }, []); return <StoreContext.Provider value={db}>{children}</StoreContext.Provider>; }
export function useDatabase() { return useContext(StoreContext); }
export function useSettings() { return useDatabase().settings ?? defaultSettings; }
