"use client";

import { useEffect, useSyncExternalStore } from "react";

interface PreviewPreferenceOptions<T extends string> {
  storageKey: string;
  eventName: string;
  attributeName: string;
  defaultValue: T;
  isValid: (value: string | null) => value is T;
}

export function usePreviewPreference<T extends string>({
  storageKey,
  eventName,
  attributeName,
  defaultValue,
  isValid,
}: PreviewPreferenceOptions<T>): [T, (next: T) => void] {
  const value = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener(eventName, onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener(eventName, onStoreChange);
      };
    },
    () => {
      try {
        const saved = window.localStorage.getItem(storageKey);
        if (isValid(saved)) {
          return saved;
        }
      } catch {
        // Ignore storage access errors in restricted browsing contexts.
      }
      return defaultValue;
    },
    () => defaultValue
  );

  useEffect(() => {
    document.documentElement.setAttribute(attributeName, value);
  }, [attributeName, value]);

  function setValue(next: T) {
    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage write failures.
    }
    window.dispatchEvent(new Event(eventName));
  }

  return [value, setValue];
}
