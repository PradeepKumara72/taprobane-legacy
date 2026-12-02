"use client";

import React, { createContext, useContext, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const MobileControlDockContext = createContext<HTMLDivElement | null>(null);

export function MobileControlDockProvider({ children }: { children: ReactNode }) {
  const [dockElement, setDockElement] = useState<HTMLDivElement | null>(null);

  return (
    <MobileControlDockContext.Provider value={dockElement}>
      {children}
      <div
        ref={setDockElement}
        className="md:hidden fixed bottom-4 left-0 right-0 z-40 flex items-center justify-center gap-2 px-3 pointer-events-none"
      />
    </MobileControlDockContext.Provider>
  );
}

export function MobileControlDockItem({ children }: { children: ReactNode }) {
  const dockElement = useContext(MobileControlDockContext);

  return dockElement ? createPortal(children, dockElement) : null;
}