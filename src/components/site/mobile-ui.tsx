import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type MobileUiContextValue = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
};

const MobileUiContext = createContext<MobileUiContextValue | null>(null);

export function MobileUiProvider({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => setMenuOpen((v) => !v), []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (menuOpen) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
      html.dataset.menuOpen = "true";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
      delete html.dataset.menuOpen;
    }
    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
      delete html.dataset.menuOpen;
    };
  }, [menuOpen]);

  const value = useMemo(
    () => ({ menuOpen, setMenuOpen, toggleMenu }),
    [menuOpen, toggleMenu],
  );

  return <MobileUiContext.Provider value={value}>{children}</MobileUiContext.Provider>;
}

export function useMobileUi() {
  const ctx = useContext(MobileUiContext);
  if (!ctx) {
    return {
      menuOpen: false,
      setMenuOpen: () => undefined,
      toggleMenu: () => undefined,
    };
  }
  return ctx;
}
