// Client-side notification inbox store backed by localStorage.
// Replace with a server-backed implementation once auth is wired up.

export type NotificationType = "booking" | "payment" | "reminder" | "system";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string; // ISO
  read: boolean;
  link?: string;
}

const STORAGE_KEY = "mindfulcare:notifications";
const EVENT = "mindfulcare:notifications:changed";

function read(): AppNotification[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(items: AppNotification[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function getNotifications(): AppNotification[] {
  return read().sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getUnreadCount(): number {
  return read().filter((n) => !n.read).length;
}

export function addNotification(
  n: Omit<AppNotification, "id" | "createdAt" | "read"> & { read?: boolean }
): AppNotification {
  const item: AppNotification = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    read: n.read ?? false,
    type: n.type,
    title: n.title,
    message: n.message,
    link: n.link,
  };
  write([item, ...read()]);
  return item;
}

export function markAsRead(id: string) {
  write(read().map((n) => (n.id === id ? { ...n, read: true } : n)));
}

export function markAllAsRead() {
  write(read().map((n) => ({ ...n, read: true })));
}

export function removeNotification(id: string) {
  write(read().filter((n) => n.id !== id));
}

export function clearAll() {
  write([]);
}

export function subscribe(cb: () => void): () => void {
  const handler = () => cb();
  window.addEventListener(EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
