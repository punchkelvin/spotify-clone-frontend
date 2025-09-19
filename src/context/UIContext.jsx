import { createContext, useContext, useState } from "react";
import { SIDEBAR_STATE } from "../utils/constants";

const UIContext = createContext();

function UIProvider({ children }) {
  const [sidebarState, setSidebarState] = useState(SIDEBAR_STATE.NORMAL);

  function toggleSidebarState(state) {
    setSidebarState(state);
  }

  return (
    <UIContext.Provider
      value={{
        sidebarState,
        toggleSidebarState,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}

function useUIProvider() {
  const context = useContext(UIContext);
  if (context === undefined) {
    throw new Error("UI context was used outside of ui provider");
  }
  return context;
}

export { useUIProvider, UIProvider };
