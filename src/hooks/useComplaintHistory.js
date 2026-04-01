// localStorage hook for complaint history

import { useState, useEffect } from 'react';

const STORAGE_KEY = 'civicai_history';

export function useComplaintHistory() {
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch { /* ignore */ }
  }, [history]);

  function addToHistory(complaint, location, result) {
    const entry = {
      id: Date.now(),
      date: new Date().toISOString(),
      complaint: complaint.slice(0, 120),
      location: location || '',
      category: result.category,
      severity: result.severity,
      priority_score: result.priority_score,
    };
    setHistory(prev => [entry, ...prev].slice(0, 20)); // keep last 20
  }

  function clearHistory() {
    setHistory([]);
  }

  return { history, addToHistory, clearHistory };
}
