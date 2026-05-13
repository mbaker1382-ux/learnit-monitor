"use client";

const queueKey = "learnit-monitor-offline-queue";

export type OfflinePayload = {
  id: string;
  type: "usage" | "allocation" | "incident";
  payload: unknown;
  createdAt: string;
};

export function enqueueOfflineReport(report: OfflinePayload) {
  const existing = getOfflineQueue();
  localStorage.setItem(queueKey, JSON.stringify([...existing, report]));
}

export function getOfflineQueue(): OfflinePayload[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(queueKey) ?? "[]") as OfflinePayload[];
  } catch {
    return [];
  }
}

export function clearOfflineQueue() {
  localStorage.removeItem(queueKey);
}

export async function syncOfflineQueue(syncer: (item: OfflinePayload) => Promise<void>) {
  const queue = getOfflineQueue();
  for (const item of queue) {
    await syncer(item);
  }
  clearOfflineQueue();
}
