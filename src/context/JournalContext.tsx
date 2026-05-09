import React, { useState, createContext, useContext } from 'react';
import { JournalEntry, MOCK_JOURNALS } from '../data/mockData';
interface JournalContextType {
  journals: JournalEntry[];
  addJournal: (entry: Omit<JournalEntry, 'id' | 'reviewStatus'>) => void;
}
const JournalContext = createContext<JournalContextType | undefined>(undefined);
export function JournalProvider({ children }: {children: ReactNode;}) {
  const [journals, setJournals] = useState<JournalEntry[]>(MOCK_JOURNALS);
  const addJournal = (entry: Omit<JournalEntry, 'id' | 'reviewStatus'>) => {
    const newEntry: JournalEntry = {
      ...entry,
      id: Date.now().toString(),
      reviewStatus: 'pending'
    };
    setJournals((prev) => [newEntry, ...prev]);
  };
  return (
    <JournalContext.Provider
      value={{
        journals,
        addJournal
      }}>
      
      {children}
    </JournalContext.Provider>);

}
export function useJournals() {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournals must be used within JournalProvider');
  }
  return context;
}