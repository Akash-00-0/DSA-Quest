"use client";

import { useSyncExternalStore } from "react";

// Hydration uses the server snapshot; client-only navigation uses the client snapshot.
const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function useClientReady() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
