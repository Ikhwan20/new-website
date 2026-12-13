"use client";

import { useSyncExternalStore } from "react";

export interface QuoteListItem {
  sku: string;
  name: string;
  quantity: string;
  notes?: string;
}

const STORAGE_KEY = "new_rfq_quote_list_v1";
const CHANGE_EVENT = "new-quote-list-updated";
const EMPTY_LIST: QuoteListItem[] = [];

let cachedRaw: string | null = null;
let cachedParsed: QuoteListItem[] = EMPTY_LIST;

function readStorage(): QuoteListItem[] {
  if (typeof window === "undefined") return EMPTY_LIST;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_LIST;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      cachedParsed = parsed.filter(
        (item): item is QuoteListItem =>
          typeof item?.sku === "string" && typeof item?.name === "string"
      );
      return cachedParsed;
    }
  } catch {
    // Ignore storage read errors
  }
  cachedParsed = EMPTY_LIST;
  return cachedParsed;
}

function writeStorage(items: QuoteListItem[]) {
  if (typeof window === "undefined") return;
  try {
    const raw = JSON.stringify(items);
    cachedRaw = raw;
    cachedParsed = items;
    window.localStorage.setItem(STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function subscribeQuoteList(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function getQuoteListSnapshot(): QuoteListItem[] {
  return readStorage();
}

export function getQuoteListServerSnapshot(): QuoteListItem[] {
  return EMPTY_LIST;
}

export function upsertQuoteItem(item: {
  sku: string;
  name: string;
  quantity?: string;
  notes?: string;
}) {
  const current = readStorage();
  const idx = current.findIndex((existing) => existing.sku === item.sku);
  if (idx >= 0) {
    const updated = [...current];
    updated[idx] = {
      ...updated[idx],
      name: item.name,
      quantity: item.quantity !== undefined ? item.quantity : updated[idx].quantity,
      notes: item.notes !== undefined ? item.notes : updated[idx].notes,
    };
    writeStorage(updated);
    return;
  }
  writeStorage([
    ...current,
    {
      sku: item.sku,
      name: item.name,
      quantity: item.quantity ?? "",
      notes: item.notes ?? "",
    },
  ]);
}

export function updateQuoteItemField(
  sku: string,
  field: "quantity" | "notes",
  value: string
) {
  const current = readStorage();
  const updated = current.map((item) =>
    item.sku === sku ? { ...item, [field]: value } : item
  );
  writeStorage(updated);
}

export function removeQuoteItem(sku: string) {
  const current = readStorage();
  writeStorage(current.filter((item) => item.sku !== sku));
}

export function clearQuoteList() {
  writeStorage([]);
}

export function useQuoteList(): QuoteListItem[] {
  return useSyncExternalStore(
    subscribeQuoteList,
    getQuoteListSnapshot,
    getQuoteListServerSnapshot
  );
}
