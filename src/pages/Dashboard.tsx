import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  Video,
  CreditCard,
  User,
  Settings,
  Bell,
  LogOut,
  X,
  ChevronRight,
} from "lucide-react";

const upcomingAppointments = [
  {
    id: 1,
    therapist: "Dr. Sarah Chen",
    avatar: "SC",
    specialization: "Anxiety & Depression",
    date: "Monday, Jan 13",
    time: "10:00 AM",
    status: "confirmed",
    type: "video",
  },
  {
    id: 2,
    therapist: "Dr. Sarah Chen",
    avatar: "SC",
    specialization: "Anxiety & Depression",
    date: "Monday, Jan 20",
    time: "10:00 AM",
    status: "confirmed",
    type: "video",
  },
];

const paymentHistory = [
  {
    id: 1,
    therapist: "Dr. Sarah Chen",
    date: "Jan 6, 2024",
    amount: 120,
    status: "completed",
  },
  {
    id: 2,
    therapist: "Dr. Sarah Chen",
    date: "Dec 23, 2023",
    amount: 120,
    status: "completed",
  },
  {
    id: 3,
    therapist: "Dr. Michael Roberts",
    date: "Dec 15, 2023",
    amount: 140,
    status: "completed",
  },
];

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("appointments");

  const tabs = [
    { id: "appointments", label: "Appointments", icon: Calendar },
    { id: "payments", label: "Payment History", icon: CreditCard },
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <main className="container py-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold">Welcome back, John!</h1>
            <p className="text-muted-foreground">Manage your therapy sessions and account</p>
          </div>
          <Link to="/therapists">
            <Button variant="hero">
              <Calendar className="h-4 w-4" />
              Book New Session
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-border bg-card p-4 shadow-soft">
              <nav className="space-y-1">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <tab.icon className="h-5 w-5" />
                    {tab.label}
                  </button>
                ))}
                <div className="my-2 h-px bg-border" />
                <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-destructive hover:bg-destructive/10">
                  <LogOut className="h-5 w-5" />
                  Log Out
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Appointments Tab */}
            {activeTab === "appointments" && (
              <>
                {/* Quick Stats */}
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Upcoming Sessions", value: "2", icon: Calendar, color: "primary" },
                    { label: "Total Sessions", value: "12", icon: Video, color: "secondary" },
                    { label: "This Month", value: "$240", icon: CreditCard, color: "success" },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-border bg-card p-6 shadow-soft"
                    >
                      <div className="mb-2 flex items-center justify-between">
                        <stat.icon className={`h-5 w-5 ${stat.color === "primary" ? "text-primary" : stat.color === "secondary" ? "text-secondary-foreground" : "text-success"}`} />
                      </div>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Upcoming Appointments */}
                <div className="rounded-2xl border border-border bg-card shadow-soft">
                  <div className="border-b border-border p-6">
                    <h2 className="font-heading text-xl font-semibold">Upcoming Sessions</h2>
                  </div>
                  <div className="divide-y divide-border">
                    {upcomingAppointments.map((apt) => (
                      <div key={apt.id} className="flex items-center justify-between p-6">
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-lg font-bold text-card">
                            {apt.avatar}
                          </div>
                          <div>
                            <p className="font-medium">{apt.therapist}</p>
                            <p className="text-sm text-muted-foreground">{apt.specialization}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{apt.date}</p>
                          <p className="text-sm text-muted-foreground flex items-center justify-end gap-1">
                            <Clock className="h-3 w-3" />
                            {apt.time}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="secondary" size="sm">
                            <Video className="h-4 w-4" />
                            Join
                          </Button>
                          <Button variant="ghost" size="icon">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Payments Tab */}
            {activeTab === "payments" && (
              <div className="rounded-2xl border border-border bg-card shadow-soft">
                <div className="border-b border-border p-6">
                  <h2 className="font-heading text-xl font-semibold">Payment History</h2>
                </div>
                <div className="divide-y divide-border">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-6">
                      <div>
                        <p className="font-medium">{payment.therapist}</p>
                        <p className="text-sm text-muted-foreground">{payment.date}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold">${payment.amount}.00</span>
                        <span className="rounded-full bg-success/10 px-3 py-1 text-xs font-medium text-success">
                          Completed
                        </span>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Your Profile</h2>
                <div className="flex items-center gap-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl font-bold text-card">
                    JD
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">John Doe</h3>
                    <p className="text-muted-foreground">john.doe@example.com</p>
                    <p className="mt-1 text-sm text-muted-foreground">Member since December 2023</p>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Settings</h2>
                <div className="space-y-4">
                  {["Email Notifications", "SMS Reminders", "Marketing Emails"].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between rounded-xl border border-border p-4">
                      <div className="flex items-center gap-3">
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        <span>{setting}</span>
                      </div>
                      <button className="relative h-6 w-11 rounded-full bg-primary transition-colors">
                        <span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-card shadow-sm" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
