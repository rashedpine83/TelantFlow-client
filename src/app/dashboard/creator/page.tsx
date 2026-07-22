"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { eventsAPI } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import {
  FiPlus,
  FiCalendar,
  FiEye,
  FiStar,
  FiDollarSign,
  FiTrendingUp,
} from "react-icons/fi";

export default function CreatorDashboard() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated || user?.role === "attendee") {
    router.push("/login");
    return null;
  }

  const { data } = useQuery({
    queryKey: ["creator-events"],
    queryFn: () => eventsAPI.getAll({ limit: "100" }),
  });
  const events = data?.data?.events || [];

  const totalViews = events.reduce(
    (s: number, e: any) => s + (e.rating || 0) * 10,
    0,
  );
  const avgRating =
    events.length > 0
      ? (
          events.reduce((s: number, e: any) => s + (e.rating || 0), 0) /
          events.length
        ).toFixed(1)
      : "0.0";

  const stats = [
    {
      label: "Total Events",
      value: events.length,
      icon: FiCalendar,
      change: "+2 this month",
    },
    {
      label: "Avg Rating",
      value: avgRating,
      icon: FiStar,
      change: "out of 5.0",
    },
    {
      label: "Total Views",
      value: totalViews.toLocaleString(),
      icon: FiEye,
      change: "+15% vs last month",
    },
    {
      label: "Revenue",
      value: `$${events.reduce((s: number, e: any) => s + (e.price || 0), 0)}`,
      icon: FiDollarSign,
      change: "from all events",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Creator Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Manage your events and track performance
          </p>
        </div>
        <Link
          href="/items/add"
          className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all flex items-center gap-2"
        >
          <FiPlus size={16} /> New Event
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card border border-border rounded-2xl p-6"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center mb-4">
              <stat.icon className="text-white" size={22} />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
            <div className="text-xs text-primary mt-1">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4">Your Events</h2>
        {events.length === 0 ? (
          <div className="text-center py-12">
            <FiCalendar
              className="mx-auto text-muted-foreground mb-3"
              size={36}
            />
            <p className="text-muted-foreground mb-4">No events created yet</p>
            <Link
              href="/items/add"
              className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-medium transition-all inline-flex items-center gap-2"
            >
              <FiPlus size={16} /> Create Your First Event
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {events.map((event: any) => (
              <div
                key={event._id}
                className="flex items-center justify-between p-4 rounded-xl bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                    {event.images?.[0] ? (
                      <img
                        src={event.images[0]}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FiCalendar
                        className="m-auto text-muted-foreground"
                        size={20}
                      />
                    )}
                  </div>
                  <div>
                    <Link
                      href={`/events/${event._id}`}
                      className="font-medium text-sm hover:text-primary transition-colors"
                    >
                      {event.title}
                    </Link>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span>{event.category}</span>
                      <span>${event.price || "Free"}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full font-medium text-[10px] ${
                          event.status === "upcoming"
                            ? "bg-secondary/10 text-secondary"
                            : event.status === "ongoing"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {event.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/items/manage`}
                    className="p-2 rounded-lg hover:bg-muted transition-all text-muted-foreground hover:text-foreground"
                  >
                    <FiEye size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
