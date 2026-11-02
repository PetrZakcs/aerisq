"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type Currency = "EUR" | "GBP";

interface RoiState {
  employees: number;
  hoursPerDay: number;
  roiCurrency: Currency;
  setEmployees: (n: number) => void;
  setHoursPerDay: (n: number) => void;
  setRoiCurrency: (c: Currency) => void;
}

const RoiContext = createContext<RoiState | null>(null);

export function RoiProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState(15);
  const [hoursPerDay, setHoursPerDay] = useState(10);
  const [roiCurrency, setRoiCurrency] = useState<Currency>("EUR");

  return (
    <RoiContext.Provider value={{ employees, hoursPerDay, roiCurrency, setEmployees, setHoursPerDay, setRoiCurrency }}>
      {children}
    </RoiContext.Provider>
  );
}

export function useRoiState() {
  const ctx = useContext(RoiContext);
  if (!ctx) throw new Error("useRoiState must be used within RoiProvider");
  return ctx;
}
