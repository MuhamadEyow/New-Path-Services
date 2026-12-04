import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultSettings } from "@/data/content";
import { getDatabase, loadBrowserDatabase, seed, subscribe, type MockDatabase } from "./mock";
const StoreContext = createContext<MockDatabase>(seed());
export function DemoProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<MockDatabase>(() => seed());
  useEffect(() => {
    loadBrowserDatabase();
    setDb({ ...getDatabase() });
    return subscribe(() => setDb({ ...getDatabase() }));
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    if (/^#[0-9a-f]{6}$/i.test(db.settings.primaryColor))
      root.style.setProperty("--primary", `oklch(from ${db.settings.primaryColor} l c h)`);
    if (/^#[0-9a-f]{6}$/i.test(db.settings.secondaryColor))
      root.style.setProperty("--brand-ink", `oklch(from ${db.settings.secondaryColor} l c h)`);
  }, [db.settings.primaryColor, db.settings.secondaryColor]);
  return <StoreContext.Provider value={db}>{children}</StoreContext.Provider>;
}
export function useDatabase() {
  return useContext(StoreContext);
}
export function useSettings() {
  return useDatabase().settings ?? defaultSettings;
}
