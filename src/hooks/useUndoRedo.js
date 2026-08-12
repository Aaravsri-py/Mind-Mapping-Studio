import { useState, useCallback } from 'react';

export const useUndoRedo = (initialState) => {
  const [history, setHistory] = useState([initialState]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const state = history[currentIndex] || initialState;

  const setState = useCallback((newState, overwrite = false) => {
    const value = typeof newState === 'function' ? newState(history[currentIndex]) : newState;

    if (overwrite) {
      const newHistory = [...history];
      newHistory[currentIndex] = value;
      setHistory(newHistory);
    } else {
      const nextHistory = history.slice(0, currentIndex + 1);
      nextHistory.push(value);
      // Limit history stack size to 50 steps
      if (nextHistory.length > 50) {
        nextHistory.shift();
        setCurrentIndex(nextHistory.length - 1);
      } else {
        setCurrentIndex(nextHistory.length - 1);
      }
      setHistory(nextHistory);
    }
  }, [history, currentIndex]);

  const undo = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, history.length]);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  const resetHistory = useCallback((newInitialState) => {
    setHistory([newInitialState]);
    setCurrentIndex(0);
  }, []);

  return {
    state,
    setState,
    undo,
    redo,
    canUndo,
    canRedo,
    resetHistory,
  };
};
