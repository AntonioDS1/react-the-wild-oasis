import { createContext, use, useEffect, useMemo } from "react";
import { useLocalStorageState } from "../hooks/useLocalStorageState";

const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [isDark, setIsDark] = useLocalStorageState(
    window.matchMedia("(prefers-color-scheme: dark)").matches,
    "isDark",
  );

  const toggleDark = () => {
    setIsDark((prev) => !prev);
  };

  const root = document.documentElement.classList;

  useEffect(() => {
    if (isDark) {
      root.add("dark");
      root.remove("light");
    } else {
      root.add("light");
      root.remove("dark");
    }
  }, [isDark]);

  const DarkModeContextValue = useMemo(() => {
    return { isDark, toggleDark };
  }, [isDark]);
  return (
    <DarkModeContext value={DarkModeContextValue}>{children}</DarkModeContext>
  );
};

export const useDarkMode = () => {
  const contextValue = use(DarkModeContext);
  if (contextValue === undefined)
    throw new Error("DarkModeContext used outside of its Provider");
  return contextValue;
};
