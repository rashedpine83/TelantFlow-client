"use client";

import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { bookingsAPI } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { FiCalendar, FiMapPin, FiXCircle, FiClock } from "react-icons/fi";
import toast from "react-hot-toast";

export default function AttendeeDashboard() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();

  if (!isAuthenticated) {
    router.push("/login");
    return null;
  }

  const { data, isLoading } = useQuery({
    queryKey: ["my-bookings"],
    queryFn: () => bookingsAPI.getMy(),
  });

  const bookings = data?.data || [];

  const handleCancel = async (id: string) => {
    try {
      await bookingsAPI.cancel(id);
      toast.success("Booking cancelled");
      window.location.reload();
    } catch {
      toast.error("Cancel failed");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">My Bookings</h1>
        <p className="text-muted-foreground mt-1">
          View and manage your event bookings
        </p>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="h-28 bg-card border border-border rounded-2xl animate-pulse"
            />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="text-center py-20 bg-card border border-border rounded-2xl">
          <FiCalendar
            className="mx-auto text-muted-foreground mb-4"
            size={48}
          />
          <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
          <p className="text-muted-foreground">
            Browse events and book your first experience!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking: any) => (
            <div
              key={booking._id}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start"
            >
              <div className="w-full sm:w-32 h-24 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                {booking.event?.images?.[0] ? (
                  <img
                    src={booking.event.images[0]}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <FiCalendar size={24} />
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-1">
                  {booking.event?.title || "Event"}
                </h3>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1">
                    <FiCalendar size={14} />
                    {booking.event?.date
                      ? new Date(booking.event.date).toLocaleDateString()
                      : "TBD"}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiMapPin size={14} />
                    {booking.event?.location || "TBD"}
                  </span>
                  <span className="flex items-center gap-1">
                    <FiClock size={14} />
                    Qty: {booking.quantity}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      booking.status === "confirmed"
                        ? "bg-secondary/10 text-secondary"
                        : booking.status === "pending"
                          ? "bg-accent/10 text-accent"
                          : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {booking.status}
                  </span>
                  <span className="text-sm font-semibold text-primary">
                    ${booking.totalPrice}
                  </span>
                </div>
              </div>
              {booking.status !== "cancelled" && (
                <button
                  onClick={() => handleCancel(booking._id)}
                  className="px-4 py-2 rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10 text-sm font-medium transition-all flex items-center gap-2"
                >
                  <FiXCircle size={16} /> Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
