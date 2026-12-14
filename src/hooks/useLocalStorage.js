import React from "react";

import { useEffect, useState } from "react";

export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  function updateValue(nextValue) {
    setValue((currentValue) =>
      typeof nextValue === "function" ? nextValue(currentValue) : nextValue
    );
  }

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {

        }
  }, [key, value]);

  return [value, updateValue];
}