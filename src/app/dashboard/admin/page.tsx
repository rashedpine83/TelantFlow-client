"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { eventsAPI, bookingsAPI } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import {
  FiUsers,
  FiCalendar,
  FiDollarSign,
  FiTrendingUp,
  FiStar,
  FiBookOpen,
} from "react-icons/fi";

export default function AdminDashboard() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || user?.role !== "admin") {
    router.push("/login");
    return null;
  }

  const { data: eventsData } = useQuery({
    queryKey: ["admin-events"],
    queryFn: () => eventsAPI.getAll({ limit: "100" }),
  });
  const { data: bookingsData } = useQuery({
    queryKey: ["admin-bookings"],
    queryFn: () => bookingsAPI.getAll(),
  });

  const events = eventsData?.data?.events || [];
  const bookings = bookingsData?.data || [];
  const totalRevenue = bookings
    .filter((b: any) => b.status === "confirmed")
    .reduce((sum: number, b: any) => sum + b.totalPrice, 0);

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      icon: FiCalendar,
      color: "from-primary to-purple-600",
    },
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: FiBookOpen,
      color: "from-secondary to-teal-600",
    },
    {
      label: "Total Revenue",
      value: `$${totalRevenue}`,
      icon: FiDollarSign,
      color: "from-accent to-amber-600",
    },
    {
      label: "Avg Rating",
      value:
        events.length > 0
          ? (
              events.reduce((s: number, e: any) => s + (e.rating || 0), 0) /
              events.length
            ).toFixed(1)
          : "0.0",
      icon: FiStar,
      color: "from-primary to-violet-600",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Platform overview and management
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4`}
            >
              <stat.icon className="text-white" size={22} />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Bookings</h2>
          <div className="space-y-3">
            {bookings.slice(0, 5).map((booking: any) => (
              <div
                key={booking._id}
                className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
              >
                <div>
                  <p className="text-sm font-medium">
                    {booking.event?.title || "Event"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {booking.user?.name || "User"}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${booking.status === "confirmed" ? "bg-secondary/10 text-secondary" : booking.status === "pending" ? "bg-accent/10 text-accent" : "bg-red-500/10 text-red-500"}`}
                >
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-4">Popular Events</h2>
          <div className="space-y-3">
            {[...events]
              .sort((a: any, b: any) => (b.rating || 0) - (a.rating || 0))
              .slice(0, 5)
              .map((event: any) => (
                <div
                  key={event._id}
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted overflow-hidden">
                      {event.images?.[0] ? (
                        <img
                          src={event.images[0]}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <FiCalendar
                          className="m-auto text-muted-foreground"
                          size={16}
                        />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{event.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {event.category}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <FiStar className="text-accent" size={12} />{" "}
                    {event.rating || "0.0"}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
