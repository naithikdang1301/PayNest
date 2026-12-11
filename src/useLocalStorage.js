import { useState, useEffect } from "react";

// Custom hook: useState jaisa hi hai, bas value localStorage mein bhi save hoti hai.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  // useEffect: jab bhi value badle, localStorage update karo
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
