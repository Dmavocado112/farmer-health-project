/*
 * Terra Viva — Vital History Hook
 * Persists screening results in localStorage so farmers can revisit
 */
import { useState, useCallback, useEffect } from "react";
import type { VitalRecord } from "@/lib/vitals";

const STORAGE_KEY = "farmer_vital_history";
const MAX_RECORDS = 10; // Keep last 10 screenings

function loadRecords(): VitalRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as VitalRecord[];
  } catch {
    return [];
  }
}

function persistRecords(records: VitalRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // localStorage may be full or unavailable
  }
}

export function useVitalHistory() {
  const [records, setRecords] = useState<VitalRecord[]>([]);

  // Load on mount
  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const saveRecord = useCallback((record: VitalRecord) => {
    setRecords((prev) => {
      const updated = [record, ...prev].slice(0, MAX_RECORDS);
      persistRecords(updated);
      return updated;
    });
  }, []);

  const deleteRecord = useCallback((id: string) => {
    setRecords((prev) => {
      const updated = prev.filter((r) => r.id !== id);
      persistRecords(updated);
      return updated;
    });
  }, []);

  const clearAll = useCallback(() => {
    setRecords([]);
    persistRecords([]);
  }, []);

  return { records, saveRecord, deleteRecord, clearAll };
}
