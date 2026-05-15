import { useEffect, useState, useCallback } from "react";
import {
  AppNotification,
  getNotifications,
  getUnreadCount,
  subscribe,
  markAsRead as _markAsRead,
  markAllAsRead as _markAllAsRead,
  removeNotification as _remove,
  clearAll as _clearAll,
} from "@/lib/notifications";

export function useNotifications() {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  const refresh = useCallback(() => {
    setNotifications(getNotifications());
    setUnreadCount(getUnreadCount());
  }, []);

  useEffect(() => {
    refresh();
    return subscribe(refresh);
  }, [refresh]);

  return {
    notifications,
    unreadCount,
    markAsRead: _markAsRead,
    markAllAsRead: _markAllAsRead,
    remove: _remove,
    clearAll: _clearAll,
  };
}
