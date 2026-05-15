import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import {
  Bell,
  Calendar,
  CreditCard,
  Clock,
  Inbox,
  Trash2,
  Check,
} from "lucide-react";
import { useNotifications } from "@/hooks/use-notifications";
import type { NotificationType } from "@/lib/notifications";

const iconFor = (type: NotificationType) => {
  switch (type) {
    case "booking":
      return Calendar;
    case "payment":
      return CreditCard;
    case "reminder":
      return Clock;
    default:
      return Inbox;
  }
};

const labelFor = (type: NotificationType) => {
  switch (type) {
    case "booking":
      return "Booking";
    case "payment":
      return "Payment";
    case "reminder":
      return "Reminder";
    default:
      return "System";
  }
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

const NotificationsPage = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead, remove, clearAll } =
    useNotifications();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold">Notifications</h1>
                <p className="text-sm text-muted-foreground">
                  {unreadCount > 0
                    ? `${unreadCount} unread ${
                        unreadCount === 1 ? "message" : "messages"
                      }`
                    : "You're all caught up"}
                </p>
              </div>
            </div>

            {notifications.length > 0 && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={markAllAsRead}>
                  <Check className="h-4 w-4" />
                  Mark all read
                </Button>
                <Button variant="ghost" size="sm" onClick={clearAll}>
                  <Trash2 className="h-4 w-4" />
                  Clear all
                </Button>
              </div>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="rounded-2xl border border-border bg-card p-12 text-center shadow-soft">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Inbox className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold">
                No notifications yet
              </h3>
              <p className="mb-6 text-sm text-muted-foreground">
                Booking confirmations, payment receipts, and session reminders
                will show up here.
              </p>
              <Link to="/therapists">
                <Button variant="hero">Find a Therapist</Button>
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {notifications.map((n) => {
                const Icon = iconFor(n.type);
                const Body = (
                  <div
                    className={`flex gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-all ${
                      !n.read
                        ? "border-primary/30 bg-primary/5"
                        : "border-border hover:border-primary/20"
                    }`}
                  >
                    <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                          {labelFor(n.type)}
                        </span>
                        <p className="font-heading font-semibold">{n.title}</p>
                        {!n.read && (
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {n.message}
                      </p>
                      <p className="mt-2 text-xs text-muted-foreground">
                        {formatDate(n.createdAt)}
                      </p>
                    </div>
                    <button
                      aria-label="Dismiss notification"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        remove(n.id);
                      }}
                      className="self-start text-muted-foreground hover:text-foreground"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );

                return (
                  <li key={n.id}>
                    {n.link ? (
                      <Link to={n.link} onClick={() => markAsRead(n.id)}>
                        {Body}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => markAsRead(n.id)}
                        className="block w-full text-left"
                      >
                        {Body}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </main>
    </div>
  );
};

export default NotificationsPage;
