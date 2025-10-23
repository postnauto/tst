import { useState, useEffect } from 'react';
import { Tour } from '@/types/tour';

const TOURS_STORAGE_KEY = 'tours';

export const useTours = () => {
  const [tours, setTours] = useState<Tour[]>([]);

  useEffect(() => {
    const storedTours = localStorage.getItem(TOURS_STORAGE_KEY);
    if (storedTours) {
      setTours(JSON.parse(storedTours));
    }
  }, []);

  const saveTours = (newTours: Tour[]) => {
    localStorage.setItem(TOURS_STORAGE_KEY, JSON.stringify(newTours));
    setTours(newTours);
  };

  const addTour = (tour: Omit<Tour, 'id' | 'createdAt'>) => {
    const newTour: Tour = {
      ...tour,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    saveTours([...tours, newTour]);
    return newTour;
  };

  const updateTour = (id: string, updates: Partial<Tour>) => {
    const updatedTours = tours.map((tour) =>
      tour.id === id ? { ...tour, ...updates } : tour
    );
    saveTours(updatedTours);
  };

  const deleteTour = (id: string) => {
    const updatedTours = tours.filter((tour) => tour.id !== id);
    saveTours(updatedTours);
  };

  const getTour = (id: string) => {
    return tours.find((tour) => tour.id === id);
  };

  return {
    tours,
    addTour,
    updateTour,
    deleteTour,
    getTour,
  };
};
