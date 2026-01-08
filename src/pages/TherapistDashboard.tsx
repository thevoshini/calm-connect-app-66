import { useState } from "react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  Video,
  User,
  Settings,
  Users,
  LogOut,
  DollarSign,
  CheckCircle,
  XCircle,
} from "lucide-react";

const bookedSessions = [
  {
    id: 1,
    patient: "John Doe",
    avatar: "JD",
    date: "Monday, Jan 13",
    time: "10:00 AM",
    status: "confirmed",
    type: "Anxiety Consultation",
  },
  {
    id: 2,
    patient: "Emily Smith",
    avatar: "ES",
    date: "Monday, Jan 13",
    time: "2:00 PM",
    status: "confirmed",
    type: "Follow-up Session",
  },
  {
    id: 3,
    patient: "Michael Brown",
    avatar: "MB",
    date: "Wednesday, Jan 15",
    time: "11:00 AM",
    status: "pending",
    type: "Initial Consultation",
  },
  {
    id: 4,
    patient: "Sarah Johnson",
    avatar: "SJ",
    date: "Friday, Jan 17",
    time: "9:00 AM",
    status: "confirmed",
    type: "Therapy Session",
  },
];

const TherapistDashboard = () => {
  const [activeTab, setActiveTab] = useState("sessions");

  const tabs = [
    { id: "sessions", label: "Booked Sessions", icon: Calendar },
    { id: "patients", label: "Patients", icon: Users },
    { id: "earnings", label: "Earnings", icon: DollarSign },
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <Header />
      <main className="container py-8">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold">Therapist Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, Dr. Sarah Chen</p>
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
            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-4">
              {[
                { label: "Today's Sessions", value: "4", icon: Calendar, color: "primary" },
                { label: "Total Patients", value: "48", icon: Users, color: "secondary" },
                { label: "This Week", value: "12", icon: Video, color: "accent" },
                { label: "This Month", value: "$2,880", icon: DollarSign, color: "success" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border bg-card p-5 shadow-soft"
                >
                  <div className="mb-2">
                    <stat.icon className={`h-5 w-5 ${stat.color === "primary" ? "text-primary" : stat.color === "secondary" ? "text-secondary-foreground" : stat.color === "success" ? "text-success" : "text-accent-foreground"}`} />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Sessions Tab */}
            {activeTab === "sessions" && (
              <div className="rounded-2xl border border-border bg-card shadow-soft">
                <div className="border-b border-border p-6">
                  <h2 className="font-heading text-xl font-semibold">Upcoming Sessions</h2>
                </div>
                <div className="divide-y divide-border">
                  {bookedSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-6">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-lg font-bold text-secondary-foreground">
                          {session.avatar}
                        </div>
                        <div>
                          <p className="font-medium">{session.patient}</p>
                          <p className="text-sm text-muted-foreground">{session.type}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{session.date}</p>
                        <p className="text-sm text-muted-foreground flex items-center justify-end gap-1">
                          <Clock className="h-3 w-3" />
                          {session.time}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            session.status === "confirmed"
                              ? "bg-success/10 text-success"
                              : "bg-warning/10 text-warning-foreground"
                          }`}
                        >
                          {session.status}
                        </span>
                        {session.status === "pending" && (
                          <>
                            <Button variant="success" size="icon" className="h-8 w-8">
                              <CheckCircle className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10">
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                        {session.status === "confirmed" && (
                          <Button variant="secondary" size="sm">
                            <Video className="h-4 w-4" />
                            Start
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Patients Tab */}
            {activeTab === "patients" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Your Patients</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {["John Doe", "Emily Smith", "Michael Brown", "Sarah Johnson"].map((patient, index) => (
                    <div key={index} className="flex items-center gap-4 rounded-xl border border-border p-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-lg font-bold text-secondary-foreground">
                        {patient.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="font-medium">{patient}</p>
                        <p className="text-sm text-muted-foreground">5 sessions completed</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Earnings Tab */}
            {activeTab === "earnings" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Earnings Overview</h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 p-6">
                    <p className="text-sm text-muted-foreground">This Month</p>
                    <p className="text-3xl font-bold">$2,880</p>
                    <p className="mt-1 text-sm text-success">+12% from last month</p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-secondary/10 to-primary/10 p-6">
                    <p className="text-sm text-muted-foreground">Total Earnings</p>
                    <p className="text-3xl font-bold">$18,240</p>
                    <p className="mt-1 text-sm text-muted-foreground">Since joining</p>
                  </div>
                </div>
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Your Profile</h2>
                <div className="flex items-center gap-6">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl font-bold text-card">
                    SC
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">Dr. Sarah Chen</h3>
                    <p className="text-primary">Anxiety & Depression Specialist</p>
                    <p className="mt-1 text-sm text-muted-foreground">12 years experience • $120/session</p>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-6 font-heading text-xl font-semibold">Availability Settings</h2>
                <p className="text-muted-foreground">Manage your available time slots here.</p>
                <Button variant="outline" className="mt-4">
                  Edit Availability
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TherapistDashboard;
