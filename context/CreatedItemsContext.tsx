import React, { createContext, useCallback, useContext, useState } from 'react';
import type { Person, Starship } from '@/types/swapi';

const CreatedItemsContext = createContext<{
  people: Person[];
  starships: Starship[];
  addPerson: (p: Person) => void;
  addStarship: (s: Starship) => void;
  getPersonById: (id: string) => Person | undefined;
  getStarshipById: (id: string) => Starship | undefined;
} | null>(null);

export function CreatedItemsProvider({ children }: { children: React.ReactNode }) {
  const [people, setPeople] = useState<Person[]>([]);
  const [starships, setStarships] = useState<Starship[]>([]);

  const addPerson = useCallback((p: Person) => {
    setPeople((prev) => [p, ...prev]);
  }, []);

  const addStarship = useCallback((s: Starship) => {
    setStarships((prev) => [s, ...prev]);
  }, []);

  const getPersonById = useCallback(
    (id: string) => people.find((p) => p.url === id || p.url.endsWith('/' + id)),
    [people]
  );

  const getStarshipById = useCallback(
    (id: string) => starships.find((s) => s.url === id || s.url.endsWith('/' + id)),
    [starships]
  );

  return (
    <CreatedItemsContext.Provider
      value={{
        people,
        starships,
        addPerson,
        addStarship,
        getPersonById,
        getStarshipById,
      }}>
      {children}
    </CreatedItemsContext.Provider>
  );
}

export function useCreatedItems() {
  const ctx = useContext(CreatedItemsContext);
  if (!ctx) throw new Error('useCreatedItems used outside provider');
  return ctx;
}
